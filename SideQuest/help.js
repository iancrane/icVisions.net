// The working watch on the SideQuest help page. It listens to nothing: visitors type or pick what they would say.
// watch.js draws the watch, and SideQuestRules.js, made from the watch app's own code, has the rules.
(function () {
    const { rules, createStartStack, drawMain, createMiddle, createElement, createButton, addFrame, fitText, createDial, updateDial,
        pulseSpeed, startPulse, stopPulse, resetPulse, changeSpeed, FIRST_BEAT_MILLISECONDS, traceHeartbeat, restartAnimation } = window.sideQuestFace;
    const { drawList, lift } = window.sideQuestList;
    const HOLD_MILLISECONDS = 500;
    const RELEASE_MILLISECONDS = 50;    // The click comes just after the finger lifts
    const DRAG_MILLISECONDS = 800;
    const DRAG_FRAMES = 40;
    const IDEAS = {
        add: ["Find the tape", "Take a shower and then get dressed"],
        insert: ["Feed the cat", "Call Mom then buy stamps"]
    };

    const screen = document.getElementById("screen");
    const status = document.getElementById("status");
    const speakForm = document.getElementById("speak");
    const speakLabel = document.getElementById("speakLabel");
    const wordsInput = document.getElementById("words");
    const ideas = document.getElementById("ideas");

    let stack = new rules.WebStack([]);
    let wayBack = null;             // "Cancel" or "Undo" while its button shows
    let wayBackTimer = 0;
    let isPulseFelt = false;        // The opening heartbeat only shows. It shakes and vibrates once the visitor taps the watch, because browsers allow no vibration before a tap
    const seenTips = new Set();
    let wayBackEnds = 0;
    let pendingAdd = null;          // { mode: "add" or "insert", isTyped }
    let mirrorObserver = new MutationObserver(() => {});
    let demoNumber = 0;             // Changes whenever a demo starts or is interrupted

    function spoken(mode, words) {
        return [["press", mode], ["listen", mode], ["words", words], ["press", "confirm"], ["submit"]];
    }

    const backSteps = [["press", "back"], ["main"]];
    const snowTask = "Check now and then for snow";
    const typingSteps = [["tell", "Press and hold Add."], ["press", "add"], ["type", "add"], ["words", snowTask],
        ["press", "save"], ["submit"], ["tell", "Typed, so it stays in one piece."]];
    const demos = {
        add: { tasks: ["Wrap presents"], steps: [...spoken("add", "Find the tape"), ["tell", "Find the tape first. The presents can wait."]] },
        insert: { tasks: ["Find the tape", "Wrap presents"], steps: [...spoken("insert", "Feed the cat"), ["tell", "Keep looking for the tape. Feed the cat next."], ["press", "task"], ["list"], ...backSteps] },
        done: { tasks: ["Find the tape", "Wrap presents"], steps: [["press", "done"], ["finish"], ["tell", "Back to wrapping presents."]] },
        undo: { tasks: ["Find the tape", "Wrap presents"], steps: [["press", "done"], ["finish"], ["press", "undo"], ["takeBack"], ["tell", "Finding the tape is back on top."]] },
        cancel: { tasks: ["Wrap presents"], steps: [...spoken("add", "Fight the cape"), ["tell", "Wrong words. Tap Cancel."], ["press", "cancel"], ["takeBack"]] },
        list: { tasks: ["Find the tape", "Feed the cat", "Wrap presents"], steps: [["press", "task"], ["list"], ...backSteps] },
        reorder: { tasks: ["Wrap presents", "Call Mom"], steps: [["press", "task"], ["list"], ["tell", "Press and hold Call Mom, then drag it up."], ["drag", 1, 0], ...backSteps] },
        several: { tasks: ["Wrap presents"], steps: [...spoken("add", "Take a shower and then get dressed"), ["press", "task"], ["list"], ["tell", "Two tasks, in the order you said them."], ...backSteps] },
        typing: { tasks: ["Wrap presents"], steps: typingSteps },
        split: { tasks: ["Wrap presents"], steps: [...spoken("add", snowTask), ["tell", "That should be one task."], ["press", "cancel"], ["takeBack"], ...typingSteps] },
        nothing: { tasks: ["Wrap presents"], steps: [["press", "add"], ["listen", "add"], ["press", "confirm"], ["submit"], ["press", "speak"], ["listen", "add"], ["words", "Find the tape"], ["press", "confirm"], ["submit"]] },
        pulse: { tasks: ["Get the vacuum", "Wrap presents"], steps: [["press", "pulse"], ["pulse"], ["tell", "A double buzz reminds you to get the vacuum."]] },
        speed: { tasks: ["Water the plants"], steps: [["press", "pulse"], ["pulse"], ["tell", "Press and hold the heart."], ["press", "pulse"], ["speed"], ["tell", "Turn the dial clockwise."], ["turn"], ...backSteps] },
        delete: { tasks: ["Call the plumber", "Wrap presents"], steps: [["press", "delete"], ["delete"], ["tell", "Gone, and it doesn't count as done."]] }
    };

    /* Changing the stack */

    function addTasks(mode, words, isTyped) {
        const previousCount = stack.tasks.length;
        if (mode === "add") stack.add(words, isTyped);
        else stack.insert(words, isTyped);
        if (stack.tasks.length === previousCount) return;
        offerWayBack();
        tell(describeAdded(mode, stack.tasks.length - previousCount));
    }

    function describeAdded(mode, count) {
        if (count > 1) return `Added ${count} tasks. Cancel takes them all back.`;
        return mode === "add" || stack.tasks.length === 1 ? "That's your current task now." : "It goes next, after your current task.";
    }

    function finishTask() {
        const finishedTask = stack.tasks[0];
        stack.finish();
        offerWayBack();
        const nextTask = stack.tasks[0];
        tell(nextTask ? `Finished: ${finishedTask}. Next up: ${nextTask}.` : "All done. Tap No tasks to start again.");
    }

    function deleteTask() {
        const deletedTask = stack.tasks[0];
        stack.delete();
        offerWayBack();
        tell(`Deleted, not done: ${deletedTask}.`);
    }

    function takeBack() {
        if (!wayBack || Date.now() >= wayBackEnds) return expireWayBack();
        tell(wayBack === "Undo" ? "Put back." : "Canceled.");
        stack.undo();
        clearWayBack();
    }

    function offerWayBack() {
        clearWayBack();
        wayBack = stack.wayBack;
        wayBackEnds = Date.now() + rules.timings.wayBackMilliseconds;
        wayBackTimer = setTimeout(expireWayBack, rules.timings.wayBackMilliseconds);
    }

    function clearWayBack() {
        clearTimeout(wayBackTimer);
        wayBack = null;
    }

    // Cancel turns into Done, and Undo goes away
    function expireWayBack() {
        clearWayBack();
        const middle = screen.querySelector(".middle");
        if (middle) {
            const replacement = createMiddle(stack, wayBack, watchActions);
            replacement.inert = middle.inert;
            middle.replaceWith(replacement);
            bindHeart();
        }
    }

    /* Pulse */

    function buzz() {
        traceHeartbeat();
        if (!isPulseFelt) return;
        restartAnimation("buzz");
        navigator.vibrate?.(pulseSpeed.pattern);   // Android phones. iPhones and computers skip it
    }

    function setPulse(isOn) {
        stack.setPulse(isOn);
        showMain();
        tell(isOn ? `Pulse is on. ${pulseSpeed.intervalText()}.` : "Pulse is off.");
    }

    function chooseSpeed(seconds) {
        if (seconds === pulseSpeed.seconds) return;
        changeSpeed(seconds, buzz);
        updateDial(screen.querySelector(".dial"));
        tell(pulseSpeed.intervalText() + ".");
    }

    function showSpeed() {
        screen.replaceChildren(...createDial(byVisitor(chooseSpeed)));
        addFrame(screen, back);
        screen.querySelector(".dial").focus({ preventScroll: true });
        tell("Turn the dial or tap − or +.");
    }

    /* Watch screens */

    // What the watch's buttons do. Tapping any of them stops a demo
    const watchActions = {
        add: byVisitor(() => startAdding("add", false)),
        insert: byVisitor(() => startAdding("insert", false)),
        list: byVisitor(() => { showList(); showTip("Long press and drag to reorder"); }),
        finish: byVisitor(() => { finishTask(); showMain(); }),
        delete: byVisitor(() => { deleteTask(); showMain(); }),
        takeBack: byVisitor(() => { takeBack(); showMain(); }),
        togglePulse: byVisitor(() => {
            setPulse(!stack.isPulseOn);
            if (stack.isPulseOn) showTip("Press and hold to change speed");
        })
    };

    const listActions = { move: byVisitor(moveTask) };
    const back = byVisitor(() => {
        closeForm();
        showMain();
        tell(stack.tasks[0] || "No tasks");
    });

    function showTip(message) {
        if (seenTips.has(message)) return;
        seenTips.add(message);
        // Inert prevents keyboard and pointer interaction with the covered controls.
        [...screen.children].forEach(element => element.inert = true);
        const tip = createButton("tip", message, () => {
            tip.remove();
            [...screen.children].forEach(element => element.inert = false);
        });
        tip.append(createElement("span", "", "Got it"));
        screen.append(tip);
        tip.focus({ preventScroll: true });
    }

    function byVisitor(action) {
        return (...values) => { stopDemo(); isPulseFelt = true; action(...values); };
    }

    function showMain() {
        if (wayBack && Date.now() >= wayBackEnds) clearWayBack();
        drawMain(screen, stack, wayBack, watchActions);
        ["add", "insert"].forEach(mode => whenHeld(mode, () => startAdding(mode, true)));
        bindHeart();
        if (stack.isPulsing) startPulse(buzz, isPulseFelt ? 0 : FIRST_BEAT_MILLISECONDS);
        else stopPulse();
    }

    function bindHeart() {
        whenHeld("pulse", showSpeed);
    }

    function whenHeld(name, action) {
        const button = screen.querySelector("." + name);
        if (!button) return;
        let timer;
        function beginHold() {
            clearTimeout(timer);
            timer = setTimeout(() => {
                if (!button.isConnected) return;
                ignoreRelease();
                byVisitor(action)();
            }, HOLD_MILLISECONDS);
        }
        button.addEventListener("pointerdown", event => { if (event.button === 0) beginHold(); });
        // Space activates native buttons on release, so keyboard users can hold it too.
        button.addEventListener("keydown", event => { if (event.key === " " && !event.repeat) beginHold(); });
        ["pointerup", "pointerleave", "pointercancel", "keyup", "blur"].forEach(name => button.addEventListener(name, () => clearTimeout(timer)));
        button.addEventListener("contextmenu", event => event.preventDefault());
    }

    // A hold changes the screen under the finger, so letting go could click a new button. Capture stops that click before any button gets it
    function ignoreRelease() {
        const swallow = event => event.stopPropagation();
        const stopSwallowing = () => setTimeout(() => removeEventListener("click", swallow, { capture: true }), RELEASE_MILLISECONDS);
        addEventListener("click", swallow, { capture: true });
        ["pointerup", "pointercancel", "keyup"].forEach(name => addEventListener(name, stopSwallowing, { capture: true, once: true }));
    }

    function renderList() {
        drawList(screen, stack, listActions);
        addFrame(screen, back);
    }

    function showList() {
        renderList();
        tell("Press and hold a task to drag it. Tap Back to return.");
    }

    // The list stays where it was, so nothing jumps
    function moveTask(from, to, isByKeyboard = false) {
        const { scrollTop } = screen.querySelector(".stack");
        const task = stack.tasks[from];
        const isMoved = to !== from && to >= 0 && to < stack.tasks.length;
        if (isMoved) {
            stack.move(from, to);
            offerWayBack();
        }
        renderList();
        const list = screen.querySelector(".stack");
        list.scrollTop = scrollTop;
        if (isByKeyboard) {
            const item = list.querySelectorAll(".item")[isMoved ? to : from];
            // Reveal the new position inside the list without moving the page.
            item.focus({ preventScroll: true });
            if (item.offsetTop < scrollTop) list.scrollTop = item.offsetTop;
            else if (item.offsetTop + item.offsetHeight > scrollTop + list.clientHeight) {
                list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
            }
        }
        if (isMoved) tell(describeMoved(task, to));
    }

    function describeMoved(task, place) {
        if (place === 0) return `${task} is your current task now.`;
        return place === 1 ? `${task} is next.` : `${task} is number ${place + 1} now.`;
    }

    function tell(message) {
        status.textContent = message;
    }

    /* Trying it out */

    function startAdding(mode, isTyped, words = "", focus = true) {
        pendingAdd = { mode, isTyped };
        const panel = createElement("div", isTyped ? "inputPanel typing" : "inputPanel");
        panel.append(createElement("b", "", mode === "add" ? "New current task" : "Next task"),
            createElement("span", "heard"), inputButtons(isTyped, false));
        screen.replaceChildren(panel);
        addFrame(screen, back);
        speakLabel.textContent = isTyped ? "Type the task" : "Type or pick what you'd say";
        speakForm.querySelector("button").textContent = isTyped ? "Save" : "Done";
        ideas.replaceChildren(...(isTyped ? [] : IDEAS[mode]).map(createIdeaButton));
        speakForm.hidden = false;
        setWords(words);
        tell(isTyped ? "Typed tasks are never split." : "On your watch, you would just talk.");
        if (isTyped && focus) wordsInput.focus({ preventScroll: true });
    }

    function inputButtons(isTyped, retry) {
        const buttons = createElement("div", "inputButtons");
        const submit = byVisitor(finishAdding);
        if (isTyped) buttons.append(createButton("save", "Save", submit));
        else {
            const type = byVisitor(() => startAdding(pendingAdd.mode, true, wordsInput.value));
            const speak = byVisitor(() => startAdding(pendingAdd.mode, false));
            buttons.append(createButton("type", "Type...", type),
                retry ? createButton("speak", "Speak", speak) : createButton("confirm", "Done", submit));
        }
        return buttons;
    }

    function nothingHeard() {
        speakForm.hidden = true;
        const panel = createElement("div", "inputPanel retry");
        panel.append(createElement("b", "", "Nothing heard"), createElement("span", "", "Try again, or type it."), inputButtons(false, true));
        screen.replaceChildren(panel);
        addFrame(screen, back);
        tell("Tap Speak or Type...");
    }

    function setWords(words) {
        wordsInput.value = words;
        const heard = screen.querySelector(".heard");
        heard.textContent = words || (pendingAdd.isTyped ? "" : "Listening…");
        if (pendingAdd.isTyped) screen.querySelector(".save").disabled = !words.trim();
        else fitText(heard, 31, 16);
    }

    function createIdeaButton(words) {
        return createButton("", `“${words}”`, byVisitor(() => setWords(words)));
    }

    function finishAdding() {
        const { mode, isTyped } = pendingAdd;
        const words = wordsInput.value.trim();
        if (!words) {
            if (!isTyped) nothingHeard();
            return;
        }
        closeForm();
        addTasks(mode, words, isTyped);
        showMain();
    }

    function closeForm() {
        pendingAdd = null;
        speakForm.hidden = true;
    }

    function reset() {
        stopDemo();
        closeForm();
        clearWayBack();
        resetPulse();
        stack = createStartStack();
        isPulseFelt = false;
        showMain();
        tell("You're wrapping presents, and the tape is missing. Tap Add.");
    }

    /* Acting out an answer */

    const demoSteps = {
        press: className => screen.querySelector("." + className).classList.add("pressed"),
        listen: mode => startAdding(mode, false),
        type: mode => startAdding(mode, true, "", false),
        words: setWords,
        submit: finishAdding,
        finish: () => { finishTask(); showMain(); },
        delete: () => { deleteTask(); showMain(); },
        pulse: () => setPulse(true),
        speed: showSpeed,
        turn: () => chooseSpeed(pulseSpeed.step(true)),
        takeBack: () => { takeBack(); showMain(); },
        list: showList,
        drag: actOutDrag,
        main: () => { showMain(); tell(stack.tasks[0]); },
        tell: tell
    };
    const stepPauses = { press: 800, listen: 950, words: 1500, tell: 1300, finish: 1100, delete: 1100, pulse: 1500,
        submit: 1100, type: 700, takeBack: 300, list: 1500, drag: 800, main: 300, speed: 900, turn: 1700 };

    // The task lifts, slides to its new place, and lands
    async function actOutDrag(from, to) {
        const thisDemo = demoNumber;
        const lifted = lift(screen.querySelector(".stack"), from);
        const distance = lifted.measureTo(to);
        await pause(500);
        for (let step = 1; step <= DRAG_FRAMES; step++) {
            if (thisDemo !== demoNumber) return;
            lifted.slideBy(distance * step / DRAG_FRAMES);
            lifted.makeRoom(Math.round(from + (to - from) * step / DRAG_FRAMES));
            await pause(DRAG_MILLISECONDS / DRAG_FRAMES);
        }
        await pause(300);
        if (thisDemo === demoNumber) moveTask(from, to);
    }

    async function playDemo(name) {
        stopDemo();
        closeForm();
        clearWayBack();
        const thisDemo = demoNumber;
        resetPulse();
        stack = new rules.WebStack(demos[name].tasks);
        isPulseFelt = true;
        showMain();
        tell("Watch this...");
        await pause(900);

        for (const [step, ...values] of demos[name].steps) {
            if (thisDemo !== demoNumber) return;
            await demoSteps[step](...values);
            await pause(stepPauses[step]);
        }
    }

    function stopDemo() {
        demoNumber++;
    }

    // A small copy of the watch, for phones, where the real one is out of view above the chart
    function createMirror() {
        const mirrorScreen = createElement("div", "screen");
        const mirrorCase = createElement("div", "case");
        const mirrorStatus = createElement("p", "mirrorStatus");
        const mirror = createElement("div", "mirror");
        mirrorCase.append(mirrorScreen);
        mirror.append(mirrorCase, mirrorStatus);
        mirror.inert = true;

        const copyWatch = () => {
            mirrorScreen.replaceChildren(...screen.cloneNode(true).childNodes);
            // Cloning DOM nodes omits the list's scroll position.
            const list = screen.querySelector(".stack");
            if (list) mirrorScreen.querySelector(".stack").scrollTop = list.scrollTop;
            mirrorStatus.textContent = status.textContent;
        };
        mirrorObserver.disconnect();
        mirrorObserver = new MutationObserver(copyWatch);
        [screen, status].forEach(element => mirrorObserver.observe(element, { childList: true, subtree: true, attributes: true }));
        copyWatch();
        return mirror;
    }

    function pause(milliseconds) {
        return new Promise(resolve => setTimeout(resolve, milliseconds));
    }

    wordsInput.addEventListener("input", byVisitor(() => setWords(wordsInput.value)));
    speakForm.addEventListener("submit", event => {
        event.preventDefault();
        byVisitor(finishAdding)();
    });
    document.getElementById("reset").addEventListener("click", reset);
    window.sideQuestWatch = { playDemo, reset, createMirror };
    reset();
})();

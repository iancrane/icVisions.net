// The working watch on the SideQuest help page. It listens to nothing: visitors type or pick what they would say.
// watch.js draws the watch, and SideQuestRules.js, made from the watch app's own code, has the rules.
(function () {
    const { rules, createStartStack, drawMain, createMiddle, createElement, createButton, restartPulse, traceHeartbeat, restartAnimation } = window.sideQuestFace;
    const HOLD_MILLISECONDS = 500;
    const BUZZ_MILLISECONDS = 200;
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
    let holdTimer = 0;
    let pendingAdd = null;          // { mode: "add" or "insert", isTyped }
    let mirrorObserver = new MutationObserver(() => {});
    let demoNumber = 0;             // Changes whenever a demo starts or is interrupted

    const demos = {
        add: { tasks: ["Wrap presents"], steps: [["press", "add"], ["hear", "add", "Find the tape"], ["add", "add", "Find the tape"], ["tell", "The tape is your task now. Wrapping presents waits underneath."]] },
        insert: { tasks: ["Find the tape", "Wrap presents"], steps: [["press", "insert"], ["hear", "insert", "Feed the cat"], ["add", "insert", "Feed the cat"], ["tell", "You're still finding the tape. The cat is next, before the presents."]] },
        done: { tasks: ["Find the tape", "Wrap presents"], steps: [["press", "done"], ["finish"], ["tell", "Found it! Back to wrapping presents."]] },
        undo: { tasks: ["Find the tape", "Wrap presents"], steps: [["press", "done"], ["finish"], ["press", "undo"], ["takeBack"], ["tell", "Finding the tape is back on top."]] },
        cancel: { tasks: ["Wrap presents"], steps: [["press", "add"], ["hear", "add", "Fight the cape"], ["add", "add", "Fight the cape"], ["tell", "That's not what you said. Tap Cancel."], ["press", "cancel"], ["takeBack"], ["tell", "Gone, as if you never said it."]] },
        list: { tasks: ["Find the tape", "Feed the cat", "Wrap presents"], steps: [["press", "task"], ["list"]] },
        several: { tasks: ["Wrap presents"], steps: [["press", "add"], ["hear", "add", "Take a shower and then get dressed"], ["add", "add", "Take a shower and then get dressed"], ["tell", "Two tasks from one sentence, with the first one on top."]] },
        typing: { tasks: ["Wrap presents"], steps: [["tell", "Touch and hold Add..."], ["press", "add"], ["type", "add", "Check now and then for snow"], ["tell", "Typed, so it stays in one piece."]] },
        pulse: { tasks: ["Get the vacuum", "Wrap presents"], steps: [["press", "pulse"], ["pulse"], ["tell", "Your mind wanders..."], ["buzz"], ["tell", "Bzzt. Oh right, the vacuum."], ["buzz"], ["tell", "It buzzes every 10 seconds, for every task, until you turn it off. We sped it up here."]] },
        delete: { tasks: ["Call the plumber", "Wrap presents"], steps: [["press", "delete"], ["delete"], ["tell", "Gone, and it doesn't count as done."]] }
    };

    /* Changing the stack */

    function addTasks(mode, words, isTyped) {
        const previousCount = stack.tasks.length;
        if (mode === "add") stack.add(words, isTyped);
        else stack.insert(words, isTyped);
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
        tell(wayBack === "Undo" ? "Put back." : "Canceled.");
        stack.undo();
        clearWayBack();
    }

    function offerWayBack() {
        clearWayBack();
        wayBack = stack.wayBack;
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
        if (middle) middle.replaceWith(createMiddle(stack, wayBack, watchActions));
    }

    /* Pulse */

    function buzz() {
        traceHeartbeat();
        restartAnimation("buzz");
        navigator.vibrate?.(BUZZ_MILLISECONDS);   // Android phones. iPhones and computers skip it
    }

    function setPulse(isOn) {
        stack.setPulse(isOn);
        if (isOn) setTimeout(buzz);   // Waits until the screen shows the heartbeat
        tell(isOn ? `Pulse is on. It buzzes every ${rules.timings.pulseSeconds} seconds until everything is done.` : "Pulse is off.");
    }

    /* Watch screens */

    // What the watch's buttons do. Tapping any of them stops a demo
    const watchActions = {
        add: byVisitor(() => startAdding("add", false)),
        insert: byVisitor(() => startAdding("insert", false)),
        list: byVisitor(showList),
        finish: byVisitor(() => { finishTask(); showMain(); }),
        delete: byVisitor(() => { deleteTask(); showMain(); }),
        takeBack: byVisitor(() => { takeBack(); showMain(); }),
        togglePulse: byVisitor(() => { setPulse(!stack.isPulseOn); showMain(); })
    };

    function byVisitor(action) {
        return () => { stopDemo(); isPulseFelt = true; action(); };
    }

    function showMain() {
        drawMain(screen, stack, wayBack, watchActions);
        ["add", "insert"].forEach(typeWhenHeld);
        restartPulse(stack.isPulsing, isPulseFelt ? buzz : traceHeartbeat);
    }

    // Holding Add or Insert types the task. The tap that ends the hold does nothing more
    function typeWhenHeld(mode) {
        const button = screen.querySelector("." + mode);
        let wasHeld = false;
        button.addEventListener("pointerdown", () => {
            wasHeld = false;
            clearTimeout(holdTimer);
            holdTimer = setTimeout(() => { wasHeld = true; stopDemo(); startAdding(mode, true); }, HOLD_MILLISECONDS);
        });
        ["pointerup", "pointerleave", "pointercancel"].forEach(name => button.addEventListener(name, () => clearTimeout(holdTimer)));
        button.addEventListener("click", event => { if (wasHeld) event.stopImmediatePropagation(); }, { capture: true });
        button.addEventListener("contextmenu", event => event.preventDefault());
    }

    function showWords(mode, words, isTyped) {
        const panel = createElement("div", "full");
        const title = isTyped ? "Typing" : mode === "add" ? "New current task" : "Next task";
        panel.append(createElement("b", "", title), createElement("span", "heard", words));
        screen.replaceChildren(panel);
    }

    function showList() {
        const list = createElement("div", "full stack");
        const [currentTask, ...waitingTasks] = stack.tasks;
        list.append(
            createElement("b", "", `Stack (${stack.tasks.length})`),
            createListItem(currentTask, 0),
            ...waitingTasks.map((task, index) => createListItem(task, index + 1)),
            createButton("backButton", "Back", byVisitor(showMain)));
        screen.replaceChildren(list);
        tell("Everything that's waiting, in order. On your watch, swipe right to go back.");
    }

    function createListItem(task, index) {
        const item = createElement("span", index === 0 ? "item current" : "item", task);
        item.prepend(createElement("small", "", ["Now", "Next"][index] || String(index + 1)));
        return item;
    }

    function tell(message) {
        status.textContent = message;
    }

    /* Trying it out */

    function startAdding(mode, isTyped) {
        pendingAdd = { mode, isTyped };
        showWords(mode, isTyped ? "..." : "Listening...", isTyped);
        speakLabel.textContent = isTyped ? "Type the task" : "Type or pick what you'd say";
        ideas.replaceChildren(...(isTyped ? [] : IDEAS[mode]).map(createIdeaButton));
        wordsInput.value = "";
        speakForm.hidden = false;
        tell(isTyped ? "Typed tasks are never split." : "On your watch, you would just talk.");
        wordsInput.focus({ preventScroll: true });
    }

    function createIdeaButton(words) {
        const button = createElement("button", "", `“${words}”`);
        button.type = "button";
        button.addEventListener("click", () => finishAdding(words));
        return button;
    }

    function finishAdding(words) {
        const { mode, isTyped } = pendingAdd;
        closeForm();
        if (words.trim()) addTasks(mode, words.trim(), isTyped);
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
        stack = createStartStack();
        isPulseFelt = false;
        showMain();
        tell("You're wrapping presents, and the tape is missing. Tap Add.");
    }

    /* Acting out an answer */

    const demoSteps = {
        press: className => { showMain(); screen.querySelector("." + className).classList.add("pressed"); },
        hear: (mode, words) => showWords(mode, words, false),
        add: (mode, words) => { addTasks(mode, words, false); showMain(); },
        type: (mode, words) => { addTasks(mode, words, true); showMain(); },
        finish: () => { finishTask(); showMain(); },
        delete: () => { deleteTask(); showMain(); },
        pulse: () => { setPulse(true); showMain(); },
        takeBack: () => { takeBack(); showMain(); },
        list: showList,
        buzz: buzz,
        tell: tell
    };
    const stepPauses = { press: 800, hear: 1700, tell: 1300, finish: 1100, delete: 1100, pulse: 1500, add: 300, type: 300, takeBack: 300, list: 300, buzz: 500 };

    async function playDemo(name) {
        stopDemo();
        closeForm();
        clearWayBack();
        const thisDemo = demoNumber;
        stack = new rules.WebStack(demos[name].tasks);
        isPulseFelt = true;
        showMain();
        tell("Watch this...");
        await pause(900);

        for (const [step, ...values] of demos[name].steps) {
            if (thisDemo !== demoNumber) return;
            demoSteps[step](...values);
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

    speakForm.addEventListener("submit", event => {
        event.preventDefault();
        finishAdding(wordsInput.value);
    });
    document.getElementById("reset").addEventListener("click", reset);
    window.sideQuestWatch = { playDemo, reset, createMirror };
    reset();
})();

// The working watch on the SideQuest help page. It follows the watch app's rules, but listens to nothing: visitors type or pick what they would say.
(function () {
    const UNDO_SECONDS = 5;
    const HOLD_MILLISECONDS = 500;
    const ACTION_WORDS = "book|bring|buy|call|check|clean|cook|do|drive|drop|eat|email|feed|find|finish|fix|get|go|grab|make|move|order|pack|pay|pick|put|return|schedule|send|set|shave|shower|start|take|turn|walk|wrap|write";
    const SPLITTING_AND = new RegExp(`(?<!\\b(?:go|come|run|try))\\s+and\\s+(?=(?:${ACTION_WORDS})\\b)`, "i");   // Keeps "go and get milk" whole
    const PULSE_SECONDS = 10;
    const FIRST_BEAT_MILLISECONDS = 1700;
    const BUZZ_MILLISECONDS = 200;
    const TRACE_MILLISECONDS = 1300;    // The green dot's trip across the heartbeat line, and its fading trail
    const HEARTBEAT = "M0 148H38L55 134 71 148H88L98 160 110 62 127 184 139 148H159L177 128 194 148H260L277 134 293 148H309L319 160 331 62 347 184 360 148H380L398 128 416 148H440";
    const START_TASKS = ["Wrap presents"];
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

    let tasks = [];                 // Each task is { name, hasPulse }. The first one is current
    let lastChange = null;          // { label, previousTasks }, for the Cancel or Undo button. Null hides it
    let changeTimer = 0;
    let pulseTimer = 0;
    let firstBeatTimer = 0;
    let traceTimer = 0;
    let isPulseFelt = false;        // The opening heartbeat only shows. It shakes and vibrates once the visitor uses Pulse
    let holdTimer = 0;
    let pendingAdd = null;          // { mode: "add" or "insert", isTyped, hasPulse }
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
        pulse: { tasks: ["Wrap presents"], steps: [["press", "add"], ["hear", "add", "Get the vacuum", true], ["add", "add", "Get the vacuum", true], ["tell", "Your mind wanders..."], ["buzz"], ["tell", "Bzzt. Oh right, the vacuum."], ["buzz"], ["tell", "It buzzes every 10 seconds until you're done. We sped it up here."]] }
    };

    /* Task rules */

    // Splits at "then". If that finds at least two tasks, also splits at "and" when an action word follows
    function splitSpokenTasks(words) {
        const parts = words.split(/[\s,.]*\b(?:and\s+)?then\b[\s,.]*/i).filter(Boolean);
        if (parts.length < 2 || /\bnow\s+and\s+then\b/i.test(words)) return [words];
        return parts.flatMap(part => part.split(SPLITTING_AND)).filter(Boolean);
    }

    function capitalize(text) {
        return text.charAt(0).toUpperCase() + text.slice(1);
    }

    function createTasks(names) {
        return names.map(name => ({ name: capitalize(name.trim()), hasPulse: false }));
    }

    function addTasks(mode, words, isTyped, hasPulse) {
        const newTasks = createTasks(isTyped ? [words] : splitSpokenTasks(words));
        newTasks.forEach(task => { task.hasPulse = hasPulse; });
        const previousTasks = tasks.slice();
        const position = mode === "insert" && tasks.length > 0 ? 1 : 0;
        tasks.splice(position, 0, ...newTasks);
        offerToTakeBack("Cancel", previousTasks);
        tell(describeAdded(mode, newTasks.length));
    }

    function describeAdded(mode, count) {
        if (count > 1) return `Added ${count} tasks. Cancel takes them all back.`;
        return mode === "add" || tasks.length === 1 ? "That's your current task now." : "It goes next, after your current task.";
    }

    function finishTask() {
        const previousTasks = tasks.slice();
        const finishedTask = tasks.shift();
        offerToTakeBack("Undo", previousTasks);
        tell(tasks.length > 0 ? `Finished: ${finishedTask.name}. Next up: ${tasks[0].name}.` : "All done. Tap No tasks to start again.");
    }

    function takeBack() {
        tell(lastChange.label === "Undo" ? "Put back." : "Canceled.");
        tasks = lastChange.previousTasks;
        clearLastChange();
    }

    function offerToTakeBack(label, previousTasks) {
        clearTimeout(changeTimer);
        lastChange = { label, previousTasks };
        changeTimer = setTimeout(expireLastChange, UNDO_SECONDS * 1000);
    }

    function clearLastChange() {
        clearTimeout(changeTimer);
        lastChange = null;
    }

    // Cancel turns into Done, and Undo goes away
    function expireLastChange() {
        clearLastChange();
        const middle = screen.querySelector(".middle");
        if (middle) middle.replaceWith(createMiddle());
    }

    /* Pulse */

    // The first beat comes early, so nobody waits 10 seconds to see it
    function restartPulse() {
        clearTimeout(firstBeatTimer);
        clearInterval(pulseTimer);
        if (tasks.length === 0 || !tasks[0].hasPulse) return;
        const beat = isPulseFelt ? buzz : traceHeartbeat;
        firstBeatTimer = setTimeout(beat, FIRST_BEAT_MILLISECONDS);
        pulseTimer = setInterval(beat, PULSE_SECONDS * 1000);
    }

    function buzz() {
        clearTimeout(firstBeatTimer);
        traceHeartbeat();
        restartAnimation("buzz");
        navigator.vibrate?.(BUZZ_MILLISECONDS);   // Android phones. iPhones and computers skip it
    }

    function traceHeartbeat() {
        restartAnimation("beat");
        clearTimeout(traceTimer);
        traceTimer = setTimeout(() => stopAnimations("beat", "buzz"), TRACE_MILLISECONDS);
    }

    function restartAnimation(className) {
        stopAnimations(className);
        document.querySelectorAll(".case").forEach(watchCase => {
            void watchCase.offsetWidth;   // Restarts the animation
            watchCase.classList.add(className);
        });
    }

    function stopAnimations(...classNames) {
        document.querySelectorAll(".case").forEach(watchCase => watchCase.classList.remove(...classNames));
    }

    /* Watch screens */

    function createElement(tagName, className, text) {
        const element = document.createElement(tagName);
        element.className = className;
        if (text) element.textContent = text;
        return element;
    }

    function createButton(className, text, onClick) {
        const button = createElement("button", className, text);
        button.type = "button";
        button.addEventListener("click", () => { stopDemo(); onClick(); });
        return button;
    }

    function showMain() {
        const bottom = createElement("div", "bottom");
        bottom.append(createAddButton("add", "Add"), createAddButton("insert", "Insert"));

        screen.replaceChildren(createTaskPanel(), createMiddle(), bottom);
        restartPulse();
    }

    function createTaskPanel() {
        if (tasks.length === 0) {
            const emptyPanel = createButton("task empty", "", () => startAdding("add", false));
            emptyPanel.append(createTaskName("No tasks"));
            return emptyPanel;
        }

        const panel = createButton("task", "", showList);
        if (tasks[0].hasPulse) panel.append(createHeartbeat());
        panel.append(createElement("span", "depth", `${tasks.length} deep`), createTaskName(tasks[0].name));
        return panel;
    }

    // A still gray line on a green grid. At each buzz, a green dot traces it
    function createHeartbeat() {
        const heartbeat = createElement("span", "heartbeat");
        heartbeat.innerHTML = `<svg viewBox="0 0 440 239" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="${HEARTBEAT}"/><path class="trace" pathLength="1" d="${HEARTBEAT}"/><circle class="dot" r="7" style="offset-path: path('${HEARTBEAT}')"/></svg>`;
        return heartbeat;
    }

    function createTaskName(text) {
        const name = createElement("span", "name", text);
        name.style.fontSize = text.length > 60 ? "14px" : text.length > 28 ? "18px" : "26px";
        return name;
    }

    // Right after adding, Cancel takes the place of Done. After finishing, Undo sits beside it
    function createMiddle() {
        const middle = createElement("div", "middle");
        if (lastChange) middle.append(createButton(lastChange.label.toLowerCase(), lastChange.label, () => { takeBack(); showMain(); }));
        if (tasks.length > 0 && lastChange?.label !== "Cancel") middle.append(createDoneButton());
        return middle;
    }

    function createDoneButton() {
        const doneButton = createButton("done", "Done", () => { finishTask(); showMain(); });
        if (tasks.length > 1) doneButton.append(createElement("small", "next", `Next: ${tasks[1].name}`));
        return doneButton;
    }

    function createAddButton(mode, text) {
        let wasHeld = false;
        const button = createButton(mode, text, () => { if (!wasHeld) startAdding(mode, false); });
        button.addEventListener("pointerdown", () => {
            wasHeld = false;
            clearTimeout(holdTimer);
            holdTimer = setTimeout(() => { wasHeld = true; stopDemo(); startAdding(mode, true); }, HOLD_MILLISECONDS);
        });
        ["pointerup", "pointerleave", "pointercancel"].forEach(name => button.addEventListener(name, () => clearTimeout(holdTimer)));
        button.addEventListener("contextmenu", event => event.preventDefault());
        return button;
    }

    function showWords(mode, words, isTyped) {
        const panel = createElement("div", "full");
        const title = isTyped ? "Typing" : mode === "add" ? "New current task" : "Next task";
        panel.append(createElement("b", "", title), createElement("span", "heard", words));
        if (mode === "add" && !isTyped) panel.append(createPulseBox("Pulse", pendingAdd));
        screen.replaceChildren(panel);
    }

    // The target is a task, or the task being added
    function createPulseBox(text, target) {
        const label = createElement("label", "pulse", text);
        const box = createElement("input", "");
        box.type = "checkbox";
        box.checked = target.hasPulse;
        box.addEventListener("change", () => { stopDemo(); target.hasPulse = box.checked; isPulseFelt = true; restartPulse(); });
        label.append(box);
        return label;
    }

    function showList() {
        const list = createElement("div", "full stack");
        const [currentTask, ...waitingTasks] = tasks;
        list.append(
            createElement("b", "", `Stack (${tasks.length})`),
            createListItem(currentTask, 0),
            createPulseBox(`Pulse every ${PULSE_SECONDS} seconds`, currentTask),
            ...waitingTasks.map((task, index) => createListItem(task, index + 1)),
            createButton("backButton", "Back", showMain));
        screen.replaceChildren(list);
        tell("Everything that's waiting, in order. On your watch, swipe right to go back.");
    }

    function createListItem(task, index) {
        const item = createElement("span", index === 0 ? "item current" : "item", task.name);
        item.prepend(createElement("small", "", ["Now", "Next"][index] || String(index + 1)));
        return item;
    }

    function tell(message) {
        status.textContent = message;
    }

    /* Trying it out */

    function startAdding(mode, isTyped) {
        pendingAdd = { mode, isTyped, hasPulse: false };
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
        const { mode, isTyped, hasPulse } = pendingAdd;
        closeForm();
        if (words.trim()) addTasks(mode, words.trim(), isTyped, hasPulse);
        showMain();
    }

    function closeForm() {
        pendingAdd = null;
        speakForm.hidden = true;
    }

    function reset() {
        stopDemo();
        closeForm();
        clearLastChange();
        tasks = createTasks(START_TASKS);
        tasks[0].hasPulse = true;
        isPulseFelt = false;
        showMain();
        tell("You're wrapping presents, and the tape is missing. Tap Add.");
    }

    /* Acting out an answer */

    const demoSteps = {
        press: className => { showMain(); screen.querySelector("." + className).classList.add("pressed"); },
        hear: (mode, words, hasPulse) => { pendingAdd = { mode, hasPulse: Boolean(hasPulse) }; showWords(mode, words, false); },
        add: (mode, words, hasPulse) => { addTasks(mode, words, false, Boolean(hasPulse)); showMain(); },
        type: (mode, words) => { addTasks(mode, words, true, false); showMain(); },
        finish: () => { finishTask(); showMain(); },
        takeBack: () => { takeBack(); showMain(); },
        list: showList,
        buzz: buzz,
        tell: tell
    };
    const stepPauses = { press: 800, hear: 1700, tell: 1300, finish: 1100, add: 300, type: 300, takeBack: 300, list: 300, buzz: 500 };

    async function playDemo(name) {
        stopDemo();
        closeForm();
        clearLastChange();
        const thisDemo = demoNumber;
        tasks = createTasks(demos[name].tasks);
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

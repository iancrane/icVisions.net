// The watch on every SideQuest page: it draws the watch face and its heartbeat. watch.css has the looks.
// Its rules, timings and shapes come from SideQuestRules.js, which the SideQuest build makes from the watch app's own code.
window.sideQuestFace = (function () {
    const rules = window["SideQuest:rules"].com.icvisions.sidequest.web;
    const START_TASKS = ["Wrap presents", "Water the plants"];
    const FIRST_BEAT_MILLISECONDS = 1700;
    const HEARTBEAT = rules.heartbeatPath(440, 239);

    let pulseTimer = 0;
    let firstBeatTimer = 0;
    let traceTimer = 0;

    function createStartStack() {
        const stack = new rules.WebStack(START_TASKS);
        stack.setPulse(true);
        return stack;
    }

    /* The main screen. actions holds what each button does: add, insert, list, finish, delete, takeBack and togglePulse */

    function drawMain(screen, stack, wayBack, actions) {
        const bottom = createElement("div", "bottom");
        bottom.append(createButton("add", "Add", actions.add), createButton("insert", "Insert", actions.insert));
        screen.replaceChildren(createTaskPanel(stack, actions), createMiddle(stack, wayBack, actions), bottom);
    }

    function createElement(tagName, className, text) {
        const element = document.createElement(tagName);
        element.className = className;
        if (text) element.textContent = text;
        return element;
    }

    function createButton(className, text, onClick) {
        const button = createElement("button", className, text);
        button.type = "button";
        if (onClick) button.addEventListener("click", onClick);
        return button;
    }

    function createTaskPanel(stack, actions) {
        const tasks = stack.tasks;
        if (tasks.length === 0) {
            const emptyPanel = createButton("task empty", "", actions.add);
            emptyPanel.append(createTaskName("No tasks"));
            return emptyPanel;
        }

        const panel = createButton("task", "", actions.list);
        if (stack.isPulsing) panel.append(createHeartbeat());
        panel.append(createElement("span", "depth", `${tasks.length} deep`), createTaskName(tasks[0]));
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

    // Three buttons: the heart, Done and the X. Right after adding, Done and the X join into Cancel. After finishing, an undo arrow takes the heart's place. Nothing ever moves
    function createMiddle(stack, wayBack, actions) {
        const middle = createElement("div", "middle");
        if (stack.tasks.length === 0) middle.append(...(wayBack ? [createWayBackButton(wayBack, actions)] : []));
        else if (wayBack === "Cancel") middle.append(createPulseButton(stack, actions), createWayBackButton(wayBack, actions));
        else middle.append(wayBack ? createUndoArrow(wayBack, actions) : createPulseButton(stack, actions), createDoneButton(stack, actions), createDeleteButton(actions));
        return middle;
    }

    function createWayBackButton(wayBack, actions) {
        return createButton(wayBack.toLowerCase(), wayBack, actions.takeBack);
    }

    function createUndoArrow(wayBack, actions) {
        const button = createWayBackButton(wayBack, actions);
        button.classList.add("arrow");
        button.setAttribute("aria-label", wayBack);
        button.innerHTML = createSymbol(rules.undoViewSize, rules.undoPath);
        return button;
    }

    function createSymbol(viewSize, path) {
        return `<svg viewBox="0 0 ${viewSize} ${viewSize}" aria-hidden="true"><path d="${path}"/></svg>`;
    }

    function createDeleteButton(actions) {
        const button = createButton("delete", "", actions.delete);
        button.setAttribute("aria-label", "Delete without marking it done");
        return button;
    }

    function createPulseButton(stack, actions) {
        const button = createButton("pulse", "", actions.togglePulse);
        button.setAttribute("aria-label", "Pulse");
        button.setAttribute("aria-pressed", stack.isPulseOn);
        button.innerHTML = createSymbol(rules.heartViewSize, rules.heartPath);
        return button;
    }

    function createDoneButton(stack, actions) {
        const doneButton = createButton("done", "Done", actions.finish);
        const nextTask = stack.tasks[1];
        if (nextTask) doneButton.append(createElement("small", "next", `Next: ${nextTask}`));
        return doneButton;
    }

    /* The heartbeat */

    // The first beat comes early, so nobody waits 10 seconds to see it
    function restartPulse(isPulsing, beat) {
        clearTimeout(firstBeatTimer);
        clearInterval(pulseTimer);
        if (!isPulsing) return;
        firstBeatTimer = setTimeout(beat, FIRST_BEAT_MILLISECONDS);
        pulseTimer = setInterval(beat, rules.timings.pulseSeconds * 1000);
    }

    function traceHeartbeat() {
        clearTimeout(firstBeatTimer);
        restartAnimation("beat");
        clearTimeout(traceTimer);
        traceTimer = setTimeout(() => stopAnimations("beat", "buzz"), rules.timings.heartbeatMilliseconds);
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

    // A watch to look at: the opening screen with its heartbeat, and buttons that do nothing
    function showStill(screen) {
        const stack = createStartStack();
        drawMain(screen, stack, null, {});
        restartPulse(stack.isPulsing, traceHeartbeat);
    }

    rules.setLook((name, value) => document.documentElement.style.setProperty(name, value));   // watch.css draws with these
    document.querySelectorAll(".screen[data-still]").forEach(showStill);
    return { rules, createStartStack, drawMain, createMiddle, createElement, createButton, restartPulse, traceHeartbeat, restartAnimation };
})();

// The flow chart on the SideQuest help page. Each choice grows the chart by one step, until it reaches an answer and the watch acts it out.
(function () {
    const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

    // Line drawings on a 24 x 24 grid
    const ICONS = {
        spark: "M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3",
        check: "M4 13l5 5L20 6",
        oops: "M12 4a8 8 0 1 0 .01 0M9 10v.01M15 10v.01M9 16c1-2 5-2 6 0",
        drift: "M7 18a4 4 0 0 1 0-8 5 5 0 0 1 10-1 4.5 4.5 0 0 1 0 9z",
        doors: "M12 21V11M12 11L5 5M12 11l7-6M5 10V5h5M14 5h5v5",
        wrench: "M15 4a5 5 0 0 0-5 7l-6 6 3 3 6-6a5 5 0 0 0 7-6l-3 3-3-1-1-3z",
        cross: "M5 5l14 14M19 5L5 19",
        now: "M13 3L5 14h6l-1 7 8-11h-6z",
        later: "M12 4a8 8 0 1 0 .01 0M12 8v4l3 2",
        several: "M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4",
        speech: "M4 5h16v11h-9l-4 4v-4H4zM9 9l6 4M15 9l-6 4",
        back: "M9 5L4 10l5 5M4 10h10a5 5 0 0 1 0 10h-3",
        heartbeat: "M2 13h5l3-8 4 14 3-6h5",
        stack: "M5 4h14v4H5zM5 10h14v4H5zM5 16h14v4H5z",
        keyboard: "M3 6h18v12H3zM7 10v.01M11 10v.01M15 10v.01M18 10v.01M8 14h8",
        tile: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
        watch: "M12 7a5 5 0 1 0 .01 0M9 7l1-4h4l1 4M9 17l1 4h4l1-4",
        phone: "M7 3h10v18H7zM11 18h2",
        chart: "M4 20h16M7 20v-6M12 20V6M17 20v-9",
        plus: "M12 5v14M5 12h14",
        silent: "M9 9v3a3 3 0 0 0 5 2M15 11V6a3 3 0 0 0-6-1M6 11a6 6 0 0 0 9 5M12 18v3M4 4l16 16",
        split: "M12 21v-8M12 13L6 6M12 13l6-7M6 11V6h5M13 6h5v5",
        screen: "M4 5h16v11H4zM9 20h6M10 9a2 2 0 1 1 2 2v1M12 14v.01",
        nothing: "M12 4a8 8 0 1 0 .01 0M6.5 6.5l11 11",
        away: "M4 10a12 12 0 0 1 16 0M7 14a7 7 0 0 1 10 0M12 18v.01M4 4l16 16",
        joined: "M4 9h16v6H4z",
        order: "M4 6h9M4 12h9M4 18h9M18 5v14M15 8l3-3 3 3M15 16l3 3 3-3",
        again: "M19 12a7 7 0 1 1-2-5M19 4v4h-4"
    };

    // A step has a question with options, or an answer: { steps, look, text, demo, legend }
    const chart = {
        question: "What's up?",
        options: [
            {
                icon: "spark", label: "Something came up", question: "When?", options: [
                    { icon: "now", label: "Now", steps: ["Tap Add", "Say the task", "Tap Done"], look: "add", text: "Your old task waits underneath.", demo: "add" },
                    { icon: "later", label: "Later", steps: ["Tap Insert", "Say the task", "Tap Done"], look: "insert", text: "It goes next. You stay on task.", demo: "insert" },
                    { icon: "several", label: "A few things", steps: ["Say “then” between them"], look: "add", text: "Say it all in one go.", demo: "several" }
                ]
            },
            { icon: "check", label: "I finished", steps: ["Tap Done"], look: "done", text: "Your next task becomes current.", demo: "done" },
            {
                icon: "drift", label: "I lose track", question: "What helps?", options: [
                    { icon: "heartbeat", label: "Nudge me", steps: ["Tap the heart"], look: "done", text: "Green is on. The pulse reminds you until you turn it off.", demo: "pulse" },
                    { icon: "heartbeat", label: "Change pulse speed", steps: ["Hold the heart", "Turn the dial", "Tap Back"], look: "done", text: "Choose how often it buzzes.", demo: "speed" },
                    { icon: "stack", label: "See it all", steps: ["Tap your task", "Tap Back"], look: "add", text: "Your tasks are in order.", demo: "list" },
                    { icon: "order", label: "Change the order", steps: ["Tap your task", "Press and hold a task, then drag", "Tap Back"], look: "add", text: "The top one is what you're doing now.", demo: "reorder" }
                ]
            },
            {
                icon: "oops", label: "Oops", question: "What happened?", options: [
                    { icon: "speech", label: "Wrong words", steps: ["Tap Cancel"], look: "insert", text: "It's there for 5 seconds.", demo: "cancel" },
                    { icon: "back", label: "Not done yet", steps: ["Tap the curved arrow"], look: "insert", text: "It's there for 5 seconds.", demo: "undo" },
                    { icon: "cross", label: "Don't need it", steps: ["Tap the red X"], look: "done", text: "It's gone, and doesn't count as done.", demo: "delete" }
                ]
            },
            {
                icon: "doors", label: "Another way", question: "Which one?", options: [
                    { icon: "keyboard", label: "Type", steps: ["Hold Add or Insert", "Type the task", "Tap Save"], look: "add", text: "Or tap Type... while listening. Typed tasks are never split.", demo: "typing" },
                    { icon: "tile", label: "Tile", steps: ["Hold any tile", "Add tiles", "SideQuest"], text: "Add, Insert and Done, without opening the app." },
                    { icon: "watch", label: "Watch face", steps: ["Hold the watch face", "Customize", "Tap a long spot", "SideQuest", "Current task"], text: "A small spot only fits 7 characters." },
                    {
                        icon: "phone", label: "Phone", question: "To do what?", options: [
                            { icon: "plus", label: "Add tasks", steps: ["Type or dictate", "Tap Add or Insert"], text: "Same stack as your watch. If the watch is away, it catches up later." },
                            { icon: "order", label: "Change the order", steps: ["Hold a task and drag it"], text: "Your watch follows." },
                            {
                                icon: "chart", label: "Look back", steps: ["Scroll down"], text: "One quest a day keeps your streak.",
                                legend: [["quest", "Quest", "a task you finished"], ["detour", "Detour", "one that cut in on another"]]
                            }
                        ]
                    }
                ]
            },
            {
                icon: "wrench", label: "Not working", question: "What's wrong?", options: [
                    {
                        icon: "silent", label: "Can't hear me", question: "What do you see?", options: [
                            { icon: "nothing", label: "Nothing added", steps: ["Tap Speak", "Wait for “Listening”", "Talk", "Tap Done"], text: "Or tap Type... to use the keyboard.", demo: "nothing" },
                            { icon: "screen", label: "A different screen", steps: ["Watch Settings", "Apps", "SideQuest", "Allow the microphone"] },
                            { icon: "away", label: "Fails away from phone", steps: ["Hold Add to type"], look: "add", text: "Speech may need your phone or Wi-Fi.", demo: "typing" }
                        ]
                    },
                    {
                        icon: "split", label: "Wrong split", question: "What did you get?", options: [
                            { icon: "split", label: "One became two", steps: ["Tap Cancel", "Hold Add to type", "Tap Save"], text: "It heard “then”. Typing never splits.", demo: "split" },
                            { icon: "joined", label: "Two became one", steps: ["Say “then” between them"], look: "add", text: "“Shave and shower” is one task. “Shave, then shower” is two.", demo: "several" }
                        ]
                    },
                    { icon: "heartbeat", label: "No buzz", steps: ["Is the heart green?", "Do Not Disturb: allow alarms"], text: "It slows down when the watch lies still." }
                ]
            }
        ]
    };

    const chartElement = document.getElementById("chart");
    const watch = window.sideQuestWatch;

    function createElement(tagName, className, ...content) {
        const element = document.createElement(tagName);
        element.className = className;
        element.append(...content);
        return element;
    }

    function createIcon(name) {
        const icon = document.createElementNS(SVG_NAMESPACE, "svg");
        const path = document.createElementNS(SVG_NAMESPACE, "path");
        icon.setAttribute("viewBox", "0 0 24 24");
        icon.setAttribute("aria-hidden", "true");
        path.setAttribute("d", ICONS[name]);
        icon.append(path);
        return icon;
    }

    function createIconButton(className, iconName, label, onClick) {
        const button = createElement("button", className, createIcon(iconName), createElement("span", "", label));
        button.type = "button";
        button.addEventListener("click", onClick);
        return button;
    }

    /* Questions */

    function createQuestion({ question, options }) {
        const step = createElement("div", "step", createElement("h2", "question", question));
        const choices = createElement("div", "choices");
        choices.append(...options.map(option => createChoice(option, step)));
        step.append(choices);
        return step;
    }

    function createChoice(option, step) {
        const button = createIconButton("choice", option.icon, option.label, () => choose(option, button, step));
        button.setAttribute("aria-pressed", "false");
        return button;
    }

    function choose(option, button, step) {
        removeStepsAfter(step);
        markChosen(button, step);
        const nextStep = option.question ? createQuestion(option) : createAnswer(option);
        chartElement.append(nextStep);
        if (!option.question) actOut(option);
        nextStep.scrollIntoView({ block: "nearest" });
    }

    function removeStepsAfter(step) {
        while (step.nextElementSibling) step.nextElementSibling.remove();
    }

    function markChosen(button, step) {
        step.classList.add("decided");
        step.querySelectorAll(".choice").forEach(choice => choice.setAttribute("aria-pressed", String(choice === button)));
    }

    /* Answers */

    function createAnswer(option) {
        const answer = createElement("div", "step answer");
        answer.append(...option.steps.map(text => createElement("div", `action ${option.look || ""}`, text)));
        if (option.legend) answer.append(createLegend(option.legend));
        if (option.text) answer.append(createElement("p", "", option.text));
        if (option.demo) answer.append(watch.createMirror(), createIconButton("again", "again", "Again", () => watch.playDemo(option.demo)));
        return answer;
    }

    function createLegend(entries) {
        const legend = createElement("div", "legend");
        legend.append(...entries.map(([className, name, meaning]) => createElement("p", "", createElement("b", className, name), ` ${meaning}`)));
        return legend;
    }

    function actOut({ demo }) {
        if (demo) watch.playDemo(demo);
        else watch.reset();
    }

    chartElement.append(createQuestion(chart));
})();

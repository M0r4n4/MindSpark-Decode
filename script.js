const questions = [
    {
        text: "A friend sends you a link to a last-minute, 3-day workshop starting tomorrow. It sounds interesting but disrupts your entire week.",
        options: [
            { text: "You feel that instant spark. You’re already picturing the people you’ll meet and the change of scenery. \"Why not?\"", type: "Explorer" },
            { text: "You check your \"internal flow.\" If you’re in the middle of a project, you’d hate to break the momentum and lose the \"feeling\" of your current work.", type: "Creator" },
            { text: "You hesitate. You start mentally weighing if the actual value of the workshop is worth the stress of rescheduling everything else.", type: "Analyst" },
            { text: "You immediately think of your existing commitments. You’d feel too guilty or disorganized canceling on people at the eleventh hour.", type: "Stabilizer" }
        ]
    },
    {
        text: "You stumble upon a strange, cryptic mystery online (like an unsolved puzzle or a weird historical fact).",
        options: [
            { text: "It sparks a specific mood or \"vibe\"; you immediately want to translate that atmosphere into a poem, a sketch, or a playlist.", type: "Creator" },
            { text: "You lose two hours falling down a rabbit hole, trying to find the logical \"glitch\" or the missing piece of information that explains it.", type: "Analyst" },
            { text: "You find it mildly interesting, but you don't let it distract you. You save it for \"later\" and get back to your actual priorities.", type: "Stabilizer" },
            { text: "You immediately send the link to three people with a \"What if...?\" text, wanting to hear their wildest theories.", type: "Explorer" }
        ]
    },
    {
        text: "You’re 90% finished with a digital project when your computer crashes and you realize you haven't saved in hours.",
        options: [
            { text: "You take a long, deep breath and step away. You need to do something physical—like a walk or a chore—to ground yourself before you even look at the screen again.", type: "Stabilizer" },
            { text: "You feel a literal \"sink\" in your chest. The emotional connection to that specific version of the work is gone, and you feel like you can't just \"remake\" it.", type: "Creator" },
            { text: "You go cold and silent. You’re already mentally auditing what was lost and calculating exactly how many hours it will take to reconstruct it systematically.", type: "Analyst" },
            { text: "You vent loudly for a minute, then pivot. Maybe the first version was getting stale anyway; you decide to try a completely different approach this time.", type: "Explorer" }
        ]
    },
    {
        text: "You’re at a social event. The music is loud, and everyone is talking over each other.",
        options: [
            { text: "You look for one person to have a \"real\" conversation with. You’d rather have one deep exchange than spend the night making small talk that leads nowhere.", type: "Analyst" },
            { text: "You stay on the edges, \"people watching.\" You’re more interested in observing the dynamics and the \"performances\" than being the center of attention.", type: "Creator" },
            { text: "You find a comfortable \"anchor\" spot (like near the food or a quiet corner) and wait for a socially acceptable window to head home.", type: "Stabilizer" },
            { text: "You drift. You bounce between three different groups, picking up bits of gossip and energy before moving on to the next person.", type: "Explorer" }
        ]
    },
    {
        text: "You have a massive task to finish. What is the actual thought that gets you to the finish line?",
        options: [
            { text: "\"I just want to get this done so I can finally clear my head for the next big idea I’m excited about.\"", type: "Explorer" },
            { text: "\"I want to get this off my plate so I can finally relax without that nagging feeling of 'unfinished business' hanging over me.\"", type: "Stabilizer" },
            { text: "\"If the final product doesn't look/feel exactly how I envisioned it in my head, it’s going to bother me forever.\"", type: "Creator" },
            { text: "\"I need to prove to myself that I can master this and do it more efficiently than it’s been done before.\"", type: "Analyst" }
        ]
    },
    {
        text: "You tried a new skill (like a new language or a sport) and you were surprisingly bad at it.",
        options: [
            { text: "You get annoyed at the method. You’re convinced there’s a more logical way to learn this and start looking for a better system or tutorial.", type: "Analyst" },
            { text: "You don't mind being \"bad\" for a while. You’re willing to put in the boring, repetitive practice until you reach a standard you’re comfortable with.", type: "Stabilizer" },
            { text: "You laugh it off. You got the \"experience\" of trying it, and now you’re already wondering if there’s a different hobby that would be more fun.", type: "Explorer" },
            { text: "You feel a bit discouraged. You wonder if you just don’t have the \"natural feel\" or the \"soul\" for this specific thing, and it hits your confidence.", type: "Creator" }
        ]
    },
    {
        text: "You have a rare, completely free Sunday. No exams, no chores, no plans.",
        options: [
            { text: "You look for something you haven’t done yet—a new neighborhood to walk through, a new cafe to try, or a random event to check out.", type: "Explorer" },
            { text: "You lean into your \"reset\" routine—favorite comfort food, a show you’ve seen before, and making sure your space feels organized for Monday.", type: "Stabilizer" },
            { text: "You find a \"project\"—a complex game strategy to learn, a documentary series, or a long-read article that requires total focus.", type: "Analyst" },
            { text: "You spend the day \"in your head\"—making something, writing, or just curating things (like photos or music) that match your current mood.", type: "Creator" }
        ]
    },
    {
        text: "A friend is crying because they failed a test they didn't study for.",
        options: [
            { text: "You try to help them analyze the \"why.\" You want to help them figure out a better study plan so they don't have to feel this way again.", type: "Analyst" },
            { text: "You provide the \"basics.\" You get them a glass of water, a tissue, and a quiet place to sit until the initial wave of panic passes.", type: "Stabilizer" },
            { text: "You try to lift the mood. You offer a distraction—like a funny story or a plan to go grab food—to help them \"snap out of it.\"", type: "Explorer" },
            { text: "You sit with them in the messiness. You don't try to \"fix\" it right away; you just understand exactly why they’re feeling that specific sense of defeat.", type: "Creator" }
        ]
    },
    {
        text: "You’re lying in bed at 2:00 AM. What is your brain most likely \"looping\" on?",
        options: [
            { text: "A social interaction that felt \"fake\" or \"off,\" and wondering if people actually see the \"real\" you or just a version you're projecting.", type: "Creator" },
            { text: "All the things you could be doing with your life and a sudden, sharp fear that you’re stuck in a rut or missing out on something bigger.", type: "Explorer" },
            { text: "A logical mistake you made or a piece of information you realized you misinterpreted. You keep replaying it to see where the \"error\" started.", type: "Analyst" },
            { text: "The list of small tasks and responsibilities you didn't get to today, and the mental weight of how much you have to manage tomorrow.", type: "Stabilizer" }
        ]
    },
    {
        text: "You’ve been assigned a new seat in a classroom that is much noisier and brighter than your old one.",
        options: [
            { text: "You actually like it. The new view and different people around you feel like a fresh start, even if it’s a bit chaotic.", type: "Explorer" },
            { text: "You immediately start scouting. You’re looking for the \"optimal\" time to work or the specific spot in the room where you’ll be least distracted.", type: "Analyst" },
            { text: "You feel \"off-balance\" and slightly irritated. You need to spend a few days \"nesting\"—organizing your new desk space until it feels like yours.", type: "Stabilizer" },
            { text: "You feel \"unplugged.\" The vibe of the new spot feels \"wrong\" for your concentration, and you struggle to find your creative rhythm in the noise.", type: "Creator" }
        ]
    }
];

const personalities = {
    Analyst: {
        title: "The Analyst",
        description: "You tend to slow things down to understand them fully. You look for patterns, logic, and clarity before acting. This helps you avoid mistakes and see things others miss. But it can also lead to overthinking or hesitation when quick action is needed. You don’t just want answers—you want the right ones."
    },
    Explorer: {
        title: "The Explorer",
        description: "You are driven by curiosity and possibility. You move toward what feels new, interesting, or full of potential. This makes you adaptable and open-minded. But it can also make it hard to stay consistent or finish what you start. You chase energy—and sometimes lose direction."
    },
    Creator: {
        title: "The Creator",
        description: "You experience things deeply and internally. You don’t just see the world—you feel it. This gives you strong imagination and emotional depth. But it can also make you sensitive to disruption, pressure, or things not matching your vision. You’re guided more by meaning than by structure."
    },
    Stabilizer: {
        title: "The Stabilizer",
        description: "You value stability, control, and a sense of order. You prefer things that are reliable and predictable. This makes you consistent and dependable. But it can also make change feel uncomfortable or stressful. You build security—but sometimes avoid the unknown."
    }
};

const actionPlans = {
    Analyst: {
        do: [
            "Break a current problem into smaller steps and solve one part only.",
            "Organize something messy in your life (notes, files, thoughts).",
            "Draft an objective pros and cons list for an upcoming decision.",
            "Try a 'zero-inbox' or minimal digital decluttering session for 20 minutes.",
            "Create a system to automate or simply manage a recurring task.",
            "Write down your immediate thoughts freely without analyzing or editing them.",
            "Tackle a mechanical or logic puzzle (like Sudoku or a physical puzzle).",
            "Delete 3 apps or tools from your phone that you haven't used in the past month.",
            "Take an unfamiliar problem in your life and break it down into a 3-step action plan.",
            "Dedicate 15 minutes to reorganizing your physical workspace for maximum efficiency."
        ],
        explore: [
            "Learn about a psychological concept (biases, thinking patterns).",
            "Watch a breakdown of how something complex works.",
            "Read an article or watch a video about a complex scientific theory explained simply.",
            "Understand the basics of a completely unfamiliar framework or coding language.",
            "Watch a documentary about history, nature, or space.",
            "Research the etymology or history of a common object or phrase.",
            "Read about different mental models for decision-making.",
            "Look into a historical strategic victory to understand the tactical logic behind it.",
            "Try learning a few words in a logic-heavy language like Lojban.",
            "Investigate the origins of a belief or system you've always taken for granted."
        ],
        think: [
            "What am I overthinking right now that doesn’t actually need perfect clarity?",
            "Where does my need for certainty come from?",
            "Am I waiting for perfect conditions instead of starting with imperfect ones?",
            "When did my expectation of logic close my mind to an emotional experience recently?",
            "How much time do I spend analyzing life versus actually participating in it?",
            "Is there a problem in my life right now that requires letting go of control to be solved?",
            "In what area of my life is my critical thinking acting as a shield against vulnerability?",
            "Could there be multiple 'right' answers to the problem I'm currently facing?",
            "When did over-preparing actually hurt my final performance?",
            "What if the solution to my current struggle requires no thought, only action?"
        ]
    },
    Explorer: {
        do: [
            "Go somewhere new without planning too much.",
            "Start something small you’ve been curious about.",
            "Order from a restaurant menu item you've never tried, or cook a new recipe.",
            "Take a walk without a destination and follow whatever catches your eye.",
            "Re-arrange the furniture in a room to instantly change the energy of the space.",
            "Pick up a random object you own and figure out how to repurpose it.",
            "Contact a friend or acquaintance you haven't spoken to in months just to say hi.",
            "Delete or snooze notifications on your phone for an entire day.",
            "Try doing an absolutely mundane task in a completely different way.",
            "Start a 5-minute creative sprint on a random idea you just had."
        ],
        explore: [
            "Try a random topic you know nothing about.",
            "Watch or read something outside your usual interests.",
            "Listen to a music genre or playlist you'd normally ignore.",
            "Find a beginner tutorial on an unusual hobby (e.g., lock picking, juggling).",
            "Look at a map of a foreign city and imagine what life is like there.",
            "Go down an internet rabbit hole on a bizarre historical event.",
            "Explore a local spot (park, museum, or shop) that you usually just drive past.",
            "Ask someone you know about a passion of theirs that you don't understand.",
            "Watch a foreign film or documentary with subtitles without looking up the plot.",
            "Look into a subculture you have no connection to and learn what they value."
        ],
        think: [
            "Am I chasing excitement or avoiding something?",
            "What do I actually want to commit to right now?",
            "When was the last time I sat in silence and didn't try to escape boredom?",
            "How often do I start things without setting the intention to finish them?",
            "Is this new idea actually good, or am I just tired of the old one?",
            "Am I confusing motion with progress?",
            "How does jumping from idea to idea protect me from feeling stuck or inadequate?",
            "What is one path I abandoned because it got hard or boring, that I might want to revisit?",
            "How can I bring more depth into the few things I actually care about?",
            "What would my life look like if I committed to a routine for just 30 days?"
        ]
    },
    Creator: {
        do: [
            "Express something you're feeling through writing, drawing, or music.",
            "Create something imperfect on purpose.",
            "Dress or style yourself in a way that perfectly reflects your internal state today.",
            "Take 10 photos of completely mundane things, trying to make them look poetic.",
            "Create a specific mood or 'vibe' in your room with lighting, scent, and sound.",
            "Free-write exactly what you’re feeling for 3 minutes without stopping or editing.",
            "Turn off all music and media for an hour and just exist in the silence.",
            "Have an honest conversation where you share a feeling you’ve been hiding.",
            "Cleanse your digital space: curate who you follow to protect your mental energy.",
            "Write an unsent letter to someone or something that has impacted you emotionally."
        ],
        explore: [
            "Look into an art style or creative medium you’ve never tried.",
            "Study how others express difficult emotions through their work.",
            "Explore the life story or documentary of a highly influential artist or visionary.",
            "Read or listen to poetry from a different era or culture.",
            "Visit an art gallery, an aesthetically pleasing cafe, or beautiful outdoor setting alone.",
            "Find music with no lyrics (like classical) and write down what images it evokes.",
            "Research different philosophies on emotion and aesthetics, like the sublime or wabi-sabi.",
            "Watch a film entirely focused on cinematography and mood rather than plot.",
            "Try to discover a new indie artist or creator with a very small following.",
            "Look at color theory and how different palettes affect human psychology."
        ],
        think: [
            "What am I feeling that I haven’t fully expressed?",
            "Do I wait for the ‘right mood’ too much instead of generating my own momentum?",
            "How often do my shifting emotions dictate my choices versus my long-term goals?",
            "Am I romanticizing my past or a potential future so much that I'm missing today?",
            "Is my sensitivity acting as a superpower right now, or a self-imposed cage?",
            "When do I feel the most authentic to myself, without needing an audience?",
            "Does focusing intensely on my internal world cause me to neglect practical reality?",
            "How can I transform a negative emotion I hold into an interesting piece of work?",
            "Do I give up on my creations when they don't immediately feel 'magic'?",
            "What if I trusted my process even when I didn't feel the 'spark'?"
        ]
    },
    Stabilizer: {
        do: [
            "Finish one small task you’ve been delaying.",
            "Clean or organize your environment.",
            "Review your finances or budget to give yourself a sense of control and clarity.",
            "Do something physical yet grounding—like yoga, stretching, or working in a garden.",
            "Create a solid morning or evening routine and stick to it today.",
            "Fix something broken in your house or workspace.",
            "Delete the old emails and unnecessary files clogging up your screen.",
            "Go to bed at a strictly set time to restore your body's rhythm.",
            "Say 'no' to a commitment you only agreed to out of obligation.",
            "Cook a reliable, comforting, heavy meal completely from scratch."
        ],
        explore: [
            "Try a small change in your routine.",
            "Learn a practical skill that improves daily life.",
            "Read up on a new organizational or productivity method like the Eisenhower Matrix.",
            "Explore how other cultures approach balance, home life, and rest (e.g., Hygge).",
            "Watch a video on the history or craftsmanship behind everyday objects.",
            "Walk around a familiar neighborhood but intentionally take a path you've never taken.",
            "Look into the origins of a tradition or habit you've always practiced.",
            "Learn about a small investment strategy or long-term financial planning concept.",
            "Find a podcast on habit formation, slow living, or practical psychology.",
            "Introduce yourself to the basics of mindfulness or grounding meditation."
        ],
        think: [
            "What am I avoiding because it feels slightly uncomfortable or unfamiliar?",
            "Is my routine helping me grow, or is it limiting me from experiencing more?",
            "Am I holding onto a relationship, habit, or role merely because it's comfortable?",
            "What happens if I let go of controlling the outcome of an upcoming event?",
            "How often do I sacrifice my own desires to keep the peace or remain dependable?",
            "If everything in my life stayed exactly like this for 10 years, would I be happy?",
            "How does a fear of change show up in my daily decision-making?",
            "Am I confusing 'feeling safe' with 'feeling alive'?",
            "What is one small, calculated risk I could take today without breaking my foundation?",
            "Where am I equating change with loss instead of viewing it as an opportunity?"
        ]
    }
};

let currentQuestionIndex = 0;
let scores = { Analyst: 0, Explorer: 0, Creator: 0, Stabilizer: 0 };
let answerHistory = [];
let finalResultType = "";

// DOM Elements
const introScreen = document.getElementById('intro-screen');
const quizScreen = document.getElementById('quiz-screen');
const loadingScreen = document.getElementById('loading-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const resultTitle = document.getElementById('result-title');
const resultDescription = document.getElementById('result-description');
const actionDo = document.getElementById('action-do');
const actionExplore = document.getElementById('action-explore');
const actionThink = document.getElementById('action-think');
const refreshActionsBtn = document.getElementById('refresh-actions-btn');

// Events
startBtn.addEventListener('click', startExperience);
refreshActionsBtn.addEventListener('click', generateActions);

function switchScreen(from, to) {
    from.classList.remove('active');
    setTimeout(() => {
        from.classList.add('hidden');
        to.classList.remove('hidden');
        setTimeout(() => {
            to.classList.add('active');
        }, 50);
    }, 500); // Wait for transition out
}

function startExperience() {
    switchScreen(introScreen, quizScreen);
    loadQuestion();
}

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    
    // Update progress
    progressText.innerText = `${currentQuestionIndex + 1} / ${questions.length}`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    // Add slight fade effect to content
    optionsContainer.style.opacity = 0;
    questionText.style.opacity = 0;
    
    setTimeout(() => {
        questionText.innerText = q.text;
        optionsContainer.innerHTML = '';
        
        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerHTML = opt.text;
            btn.addEventListener('click', () => selectOption(opt.type));
            optionsContainer.appendChild(btn);
        });

        optionsContainer.style.opacity = 1;
        questionText.style.opacity = 1;
    }, 300);
}

function selectOption(type) {
    scores[type]++;
    answerHistory.push(type);
    
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        finishQuiz();
    }
}

function finishQuiz() {
    switchScreen(quizScreen, loadingScreen);
    
    // Calculate Winner
    let maxVal = -1;
    let candidates = [];
    
    for (let type in scores) {
        if (scores[type] > maxVal) {
            maxVal = scores[type];
            candidates = [type];
        } else if (scores[type] === maxVal) {
            candidates.push(type);
        }
    }

    if (candidates.length === 1) {
        finalResultType = candidates[0];
    } else {
        // Tie breaker: Check latest appearance in history
        for (let i = answerHistory.length - 1; i >= 0; i--) {
            if (candidates.includes(answerHistory[i])) {
                finalResultType = answerHistory[i];
                break;
            }
        }
        
        // Failsafe random pick if still somehow undefined
        if (!finalResultType) {
            finalResultType = candidates[Math.floor(Math.random() * candidates.length)];
        }
    }

    setTimeout(() => {
        showResults();
    }, 2000); // Fake psychological loading logic
}

function showResults() {
    switchScreen(loadingScreen, resultScreen);
    
    const details = personalities[finalResultType];
    resultTitle.innerText = details.title;
    resultDescription.innerText = details.description;
    
    generateActions();
}

function getArrayRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateActions() {
    const plans = actionPlans[finalResultType];
    
    // Smooth transitions for text
    [actionDo, actionExplore, actionThink].forEach(el => el.style.opacity = 0);
    
    setTimeout(() => {
        actionDo.innerText = getArrayRandom(plans.do);
        actionExplore.innerText = getArrayRandom(plans.explore);
        actionThink.innerText = getArrayRandom(plans.think);
        
        [actionDo, actionExplore, actionThink].forEach(el => el.style.opacity = 1);
    }, 300);
}

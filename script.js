// =====================================
// 1. STANDARD-TRAININGSPLAN
// =====================================
 
const defaultPlan = [
    {
        id: "push",
        name: "PUSH",
        description: "Brust · Schulter · Trizeps",
        exercises: [
            { id: "p1", name: "Bankdrücken" },
            { id: "p2", name: "Schrägbankdrücken" },
            { id: "p3", name: "Schulterdrücken" },
            { id: "p4", name: "Seitheben" },
            { id: "p5", name: "Trizepsdrücken" }
        ]
    },
    {
        id: "pull",
        name: "PULL",
        description: "Rücken · Bizeps",
        exercises: [
            { id: "pu1", name: "Klimmzüge" },
            { id: "pu2", name: "Latziehen" },
            { id: "pu3", name: "Rudern" },
            { id: "pu4", name: "Face Pulls" },
            { id: "pu5", name: "Bizepscurls" }
        ]
    },
    {
        id: "legs",
        name: "LEGS",
        description: "Beine · Gesäß",
        exercises: [
            { id: "l1", name: "Kniebeugen" },
            { id: "l2", name: "Beinpresse" },
            { id: "l3", name: "Beinstrecker" },
            { id: "l4", name: "Beinbeuger" },
            { id: "l5", name: "Wadenheben" }
        ]
    }
];
 
 
// =====================================
// 2. DATEN LADEN UND SPEICHERN
// =====================================
 
function loadPlan() {
    const savedPlan = localStorage.getItem("fittrackPlan");
 
    if (savedPlan) {
        return JSON.parse(savedPlan);
    }
 
    return defaultPlan;
}
 
let workouts = loadPlan();
 
let completedExercises = new Set(
    JSON.parse(localStorage.getItem("fittrackCompleted") || "[]")
);
 
function saveData() {
    localStorage.setItem("fittrackPlan", JSON.stringify(workouts));
 
    localStorage.setItem(
        "fittrackCompleted",
        JSON.stringify([...completedExercises])
    );
}
 
 
// =====================================
// 3. DASHBOARD AKTUALISIEREN
// =====================================
 
function updateDashboard() {
 
    const totalExercises = workouts.reduce(
        (total, workout) => total + workout.exercises.length,
        0
    );
 
    const completedCount = completedExercises.size;
 
    document.getElementById("dayCount").textContent = workouts.length;
 
    document.getElementById("exerciseCount").textContent = totalExercises;
 
    document.getElementById("completedCount").textContent = completedCount;
}
 
 
// =====================================
// 4. TRAININGSPLAN ANZEIGEN
// =====================================
 
function displayWorkouts() {
 
    const container = document.getElementById("workoutContainer");
 
    container.innerHTML = "";
 
    workouts.forEach(function(workout) {
 
        const card = document.createElement("div");
        card.className = "workout-card";
 
        const title = document.createElement("h3");
        title.textContent = workout.name;
 
        const description = document.createElement("p");
        description.className = "workout-description";
        description.textContent = workout.description;
 
        const exerciseList = document.createElement("div");
        exerciseList.className = "exercise-list";
 
        workout.exercises.forEach(function(exercise) {
 
            const item = document.createElement("div");
            item.className = "exercise-item";
 
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
 
            checkbox.checked = completedExercises.has(exercise.id);
 
            const label = document.createElement("label");
            label.textContent = exercise.name;
 
            if (checkbox.checked) {
                label.classList.add("completed");
            }
 
            checkbox.addEventListener("change", function() {
 
                if (checkbox.checked) {
                    completedExercises.add(exercise.id);
                } else {
                    completedExercises.delete(exercise.id);
                }
 
                label.classList.toggle("completed", checkbox.checked);
 
                saveData();
                updateDashboard();
            });
 
            const actions = document.createElement("div");
            actions.className = "exercise-actions";
 
            const editButton = document.createElement("button");
            editButton.textContent = "Bearbeiten";
 
            editButton.addEventListener("click", function() {
                editExercise(workout.id, exercise.id);
            });
 
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Löschen";
            deleteButton.className = "delete-button";
 
            deleteButton.addEventListener("click", function() {
                deleteExercise(workout.id, exercise.id);
            });
 
            actions.appendChild(editButton);
            actions.appendChild(deleteButton);
 
            item.appendChild(checkbox);
            item.appendChild(label);
            item.appendChild(actions);
 
            exerciseList.appendChild(item);
        });
 
 
        // Formular zum Hinzufügen neuer Übungen
 
        const form = document.createElement("form");
        form.className = "add-exercise-form";
 
        const input = document.createElement("input");
        input.type = "text";
        input.placeholder = "Neue Übung...";
 
        const addButton = document.createElement("button");
        addButton.type = "submit";
        addButton.textContent = "+";
 
        form.addEventListener("submit", function(event) {
            event.preventDefault();
 
            addExercise(workout.id, input.value);
        });
 
        form.appendChild(input);
        form.appendChild(addButton);
 
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(exerciseList);
        card.appendChild(form);
 
        container.appendChild(card);
    });
 
    updateDashboard();
}
 
 
// =====================================
// 5. ÜBUNG HINZUFÜGEN
// =====================================
 
function addExercise(workoutId, exerciseName) {
 
    const name = exerciseName.trim();
 
    if (name === "") {
        alert("Bitte gib einen Übungsnamen ein!");
        return;
    }
 
    const workout = workouts.find(function(item) {
        return item.id === workoutId;
    });
 
    const alreadyExists = workouts.some(function(item) {
        return item.exercises.some(function(exercise) {
            return exercise.name.toLowerCase() === name.toLowerCase();
        });
    });
 
    if (alreadyExists) {
        alert("Diese Übung existiert bereits!");
        return;
    }
 
    workout.exercises.push({
        id: crypto.randomUUID(),
        name: name
    });
 
    saveData();
    displayWorkouts();
}
 
 
// =====================================
// 6. ÜBUNG BEARBEITEN
// =====================================
 
function editExercise(workoutId, exerciseId) {
 
    const workout = workouts.find(function(item) {
        return item.id === workoutId;
    });
 
    const exercise = workout.exercises.find(function(item) {
        return item.id === exerciseId;
    });
 
    const newName = prompt("Neuer Übungsname:", exercise.name);
 
    if (newName === null) {
        return;
    }
 
    const name = newName.trim();
 
    if (name === "") {
        alert("Der Übungsname darf nicht leer sein!");
        return;
    }
 
    const alreadyExists = workouts.some(function(item) {
        return item.exercises.some(function(other) {
            return other.id !== exerciseId &&
                other.name.toLowerCase() === name.toLowerCase();
        });
    });
 
    if (alreadyExists) {
        alert("Diese Übung existiert bereits!");
        return;
    }
 
    exercise.name = name;
 
    saveData();
    displayWorkouts();
}
 
 
// =====================================
// 7. ÜBUNG LÖSCHEN
// =====================================
 
function deleteExercise(workoutId, exerciseId) {
 
    const confirmed = confirm("Möchtest du diese Übung wirklich löschen?");
 
    if (!confirmed) {
        return;
    }
 
    const workout = workouts.find(function(item) {
        return item.id === workoutId;
    });
 
    workout.exercises = workout.exercises.filter(function(exercise) {
        return exercise.id !== exerciseId;
    });
 
    completedExercises.delete(exerciseId);
 
    saveData();
    displayWorkouts();
}
 
 
// =====================================
// 8. WOCHE ZURÜCKSETZEN
// =====================================
 
document.getElementById("resetWeekButton").addEventListener("click", function() {
 
    const confirmed = confirm(
        "Möchtest du alle erledigten Übungen zurücksetzen? Dein Trainingsplan bleibt erhalten."
    );
 
    if (!confirmed) {
        return;
    }
 
    completedExercises.clear();
 
    saveData();
    displayWorkouts();
});
 
 
// =====================================
// 9. FITTRACK STARTEN
// =====================================
 
displayWorkouts();
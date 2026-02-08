let teamOfPlayers;

function createTeamOfPlayers() {
    let maxPlayers = document.getElementById("maxPlayers").value;
    teamOfPlayers = new Team(maxPlayers);

    document.getElementById("firstMenu").classList.add("hidden");
    document.getElementById("mainMenu").classList.remove("hidden");
}

function mainMenuSelection() {
    if (document.getElementById("addPlayer").checked) {
        hideMenus();
        document.getElementById("addPlayerMenu").classList.remove("hidden");
    } else if (document.getElementById("addPlayerRatings").checked) {
        hideMenus();
        addPlayerRatings();
    } else if (document.getElementById("addToSquad").checked) {
        hideMenus();
        addPlayerToSquad();
    } else if (document.getElementById("removeFromSquad").checked) {
        hideMenus();
        removePlayerFromSquad();
    } else if (document.getElementById("listPlayers").checked) {
        hideMenus();
        listPlayers();
    } else if (document.getElementById("listSquadPlayers").checked) {
        hideMenus();
        listSquadPlayers();
    } else if (document.getElementById("listPlayersAboveAverage").checked) {
        hideMenus();
        listPlayersAboveAverage();
    } else if (document.getElementById("listPlayersAverage").checked) {
        hideMenus();
        listPlayersWithAverage();
    } else if (document.getElementById("averageOfPlayers").checked) {
        hideMenus();
        displayAveragePlayerRating();
    } else if (document.getElementById("lowestRatingPlayer").checked) {
        hideMenus();
        displayLowestRatingPlayer();
    } else if (document.getElementById("highestRatingPlayer").checked) {
        hideMenus();
        displayHighestRatingPlayer();
    } else if (document.getElementById("exit").checked) {
        location.reload();
    }
}

function addPlayer() {
    let name = document.getElementById("name").value;
    let playerNumber = document.getElementById("playerNumber").value;
    let squad = document.querySelector('input[name="currentSquad"]:checked');

    if (!name || !playerNumber || !squad) {
        alert("Please complete all fields.");
        return;
    }

    let player = new Player(name, squad.value === "true", playerNumber);
    teamOfPlayers.addPlayer(player);

    returnToMainMenu();
}

function addPlayerRatings() {
    let text = teamOfPlayers.listPlayers();
    let index = prompt(text + "Enter the player index to add ratings:");

    if (index != null && teamOfPlayers.players[index]) {
        let player = teamOfPlayers.players[index];

        for (let i = 0; i < 6; i++) {
            let rating = prompt("Enter rating " + (i + 1) + " (0 to 5):");
            rating = parseInt(rating);
            player.addRating(rating);
        }

        alert("Ratings added to " + player.name);
    }

    returnToMainMenu();
}

function addPlayerToSquad() {
    let text = teamOfPlayers.listPlayers();
    let index = prompt(text + "Enter the player index to add to the squad:");

    if (index != null && teamOfPlayers.players[index]) {
        teamOfPlayers.players[index].currentSquadMember = true;
        alert("Player added to squad.");
    }

    returnToMainMenu();
}

function removePlayerFromSquad() {
    let text = teamOfPlayers.listPlayers();
    let index = prompt(text + "Enter the player index to remove from the squad:");

    if (index != null && teamOfPlayers.players[index]) {
        teamOfPlayers.players[index].currentSquadMember = false;
        alert("Player removed from squad.");
    }

    returnToMainMenu();
}

function listPlayers() {
    displayText(teamOfPlayers.listPlayers());
}

function listSquadPlayers() {
    displayText(teamOfPlayers.listCurrentPlayers());
}

function listPlayersAboveAverage() {
    let value = prompt("Enter minimum average rating:");
    displayText(teamOfPlayers.listPlayersAboveGivenAverageRating(value));
}

function listPlayersWithAverage() {
    displayText(teamOfPlayers.listOfPlayerWithAverageRating());
}

function displayAveragePlayerRating() {
    let avg = teamOfPlayers.averageOfPlayersAverageRating();
    displayText("Average of Players' Ratings: " + avg);
}

function displayLowestRatingPlayer() {
    let player = teamOfPlayers.playerWithLowestAverageRating();
    if (player) {
        displayText("Player with Lowest Average Rating:<br>" + player.toString());
    }
}

function displayHighestRatingPlayer() {
    let player = teamOfPlayers.playerWithHighestAverageRating();
    if (player) {
        displayText("Player with Highest Average Rating:<br>" + player.toString());
    }
}

function hideMenus() {
    document.getElementById("addPlayerMenu").classList.add("hidden");
    document.getElementById("output").classList.add("hidden");
}

function returnToMainMenu() {
    hideMenus();
    document.getElementById("mainMenu").classList.remove("hidden");
}

function displayText(text) {
    document.getElementById("output").innerHTML = text;
    document.getElementById("output").classList.remove("hidden");
}

class Team {
  //fields
  #players;
  #total;

  //constructor
  constructor(total, players = []) {
    this.#total = total;
    this.#players = players;
  }

  //methods
  get players() {
    return this.#players;
  }

  set players(players) {
    if (players.length <= this.#total) {
      this.#players = players;
    }
  }

  get total() {
    return this.#total;
  }

  set total(total) {
    if (total <= 40) {
      this.#total = total;
    } else {
      this.#total = 40;
    }
  }

  addPlayer(player) {
    if (this.#players.length <= this.total) {
      this.#players.push(player);
    }
  }

  listPlayers() {
    var text = "List of Players :<br>";
    for (var i = 0; i < this.#players.length; i++) {
      text = text + i + ": " + this.#players[i].toString() + " <br>";
    }
    return text;
  }

  listCurrentPlayers() {
    var text = "Current Squad: <br>";
    for (var i = 0; i < this.#players.length; i++) {
      if (this.#players[i].currentSquadMember == true) {
        text = text + i + ": " + this.#players[i].toString() + " <br>";
      }
    }
    return text;
  }

  listOfPlayerWithAverageRating() {
    var text = "Players with average rating: <br>";
    for (var i = 0; i < this.#players.length; i++) {
      var ratings = this.#players[i].ratings;
      var addRatings = 0;
      for (var h = 0; h < ratings.length; h++) {
        addRatings += ratings[h];
      }
      var avgRating = Math.round(addRatings / ratings.length);
      text = text + i + this.#players[i].name + ": " + avgRating + "<br>";
    }
    return text;
  }

  listPlayersAboveGivenAverageRating(value) {
    var text = "Players above rating " + value + ":<br>";
    for (var i = 0; i < this.#players.length; i++) {
      var ratings = this.#players[i].ratings;
      let totalRatings = 0;
      for (let j = 0; j < ratings.length; j++) {
        totalRatings += ratings[j];
      }
      const avgRating = Math.round(totalRatings / ratings.length);
      if (avgRating > value) {
        text += i + ": " + this.#players[i].toString() + " <br>";
      }
    }
    return text;
  }

  playerWithLowestAverageRating() {
    if (!this.isEmpty()) {
      var lowestPlayer = this.#players[0];
      var lowestAverage = 0;

      // give average rating of the default player
      let totalRatings = 0;
      for (let j = 0; j < lowestPlayer.ratings.length; j++) {
        totalRatings += lowestPlayer.ratings[j];
      }
      lowestAverage = Math.round(totalRatings / lowestPlayer.ratings.length);

      for (var i = 1; i < this.#players.length; i++) {
        //give average for new player
        let player = this.#players[i];
        let avgRating = 0;

        totalRatings = 0;
        for (let j = 0; j < player.ratings.length; j++) {
          totalRatings += player.ratings[j];
        }
        avgRating = Math.round(totalRatings / player.ratings.length);

        if (avgRating < lowestAverage) {
          lowestAverage = avgRating;
          lowestPlayer = player;
        }
      }
      return lowestPlayer;
    }
    return null;
  }
  playerWithHighestAverageRating() {
    if (!this.isEmpty()) {
      var highestPlayer = this.#players[0];
      var highestAverage = 0;

      // Calculate average rating of the first player
      let totalRatings = 0;
      for (let j = 0; j < highestPlayer.ratings.length; j++) {
        totalRatings += highestPlayer.ratings[j];
      }
      highestAverage = Math.round(totalRatings / highestPlayer.ratings.length);

      for (var i = 1; i < this.#players.length; i++) {
        let player = this.#players[i];
        let avgRating = 0;

        // Calculate average rating for the current player
        totalRatings = 0;
        for (let j = 0; j < player.ratings.length; j++) {
          totalRatings += player.ratings[j];
        }
        avgRating = Math.round(totalRatings / player.ratings.length);

        if (avgRating > highestAverage) {
          highestAverage = avgRating;
          highestPlayer = player;
        }
      }
      return highestPlayer;
    }
    return null;
  }

  averageOfPlayersAverageRating() {
    var total = 0;
    for (var i = 0; i < this.#players.length; i++) {
      var ratings = this.#players[i].ratings;
      let totalRatings = 0;
      for (let j = 0; j < ratings.length; j++) {
        totalRatings += ratings[j];
      }
      var avgRating = Math.round(totalRatings / ratings.length);
      total += avgRating;
    }
    return this.#players.length > 0 ? Math.round(total / this.#players.length) : 0;
  }

  deRegisterPlayer(indexToDeRegister) {
    if (indexToDeRegister >= 0 && indexToDeRegister < this.#players.length) {
      var player = this.#players[indexToDeRegister];
      if (player.currentSquadMember === true) {
        player.currentSquadMember = false;
        return player;
      }
    }
    return null;
  }
  isEmpty() {
    return this.#players.length === 0;
  }
}

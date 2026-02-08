class Player {
  //fields
  #name;
  #playerNumber;
  #ratings;
  #currentSquadMember;

  // Constructor
  constructor(name, currentSquadMember, playerNumber) {
    this.name = name;
    this.currentSquadMember = currentSquadMember;
    this.playerNumber = playerNumber;
    this.#ratings = [];
  }

  get name() {
    return this.#name;
  }

  set name(name) {
    if (name.length > 20) {
      name = name.substring(0, 20);
    }
    this.#name = name;
  }

  get playerNumber() {
    return this.#playerNumber;
  }

  set playerNumber(number) {
    if (number >= 1 && number <= 23) {
      this.#playerNumber = number;
    } else {
      this.#playerNumber = 23;
    }
  }

  get ratings() {
    return this.#ratings;
  }

  addRating(rating) {
    if (this.#ratings.length < 6) {
      if (rating >= 0 && rating <= 5) {
        this.#ratings.push(rating);
      } else {
        this.#ratings.push(0);
      }
    }
  }

  get currentSquadMember() {
    return this.#currentSquadMember;
  }

  set currentSquadMember(csm) {
    this.#currentSquadMember = !!csm;
  }

  toString() {
    return (
      "Player Name: " +
      this.name +
      ", Player Number: " +
      this.playerNumber +
      ", Ratings: [" +
      this.ratings.join(", ") +
      "]" +
      ", Current Squad Member: " +
      this.currentSquadMember
    );
  }
}

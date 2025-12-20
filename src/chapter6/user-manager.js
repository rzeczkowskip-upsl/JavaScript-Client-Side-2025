export class UserManager {
  #users = [];

  addUser(user) {
    this.#users.push(user);
  }

  removeUserById(id) {
    this.#users = this.#users.filter((u) => u.id.toString() !== id);
  }

  findUserById(id) {
    return this.#users.find((u) => u.id.toString() === id);
  }

  getAll() {
    return this.#users;
  }

  getUserListHtml() {
    const rows = this.#users.map((user) => {
      return `<li>
${user.getLabel()} 
<button data-action="show-user-details" data-user-id="${user.id}">details</button> 
<button data-action="delete-user" data-user-id="${user.id}">delete</button>
</li>`;
    });

    return `<ul>${rows.join('')}</ul>`;
  }
}

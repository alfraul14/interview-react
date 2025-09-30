class MySQL {
	save(data: string) {
		console.log(`Guardando en MySQL: ${data}`);
	}
}

class UserService {
	private readonly repository = new MySQL();

	createUser(name: string) {
		this.repository.save(name);
	}
}

const service = new UserService();
service.createUser("Alice");

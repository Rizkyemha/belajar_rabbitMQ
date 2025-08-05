const amqp = require("amqplib");

const init = async () => {
	const connection = await amqp.connect("amqp://localhost");
	const channel = await connection.createChannel();

	const queue = "belajar_rabbitmq";
	const message = "Hello World, belajar menggunakan message broker RabbitMQ!";

	await channel.assertQueue(queue, {
		durable: true,
	});

	channel.sendToQueue(queue, Buffer.from(message));
	console.log("Pesan berhasil dikirim!", queue);

	setTimeout(() => {
		connection.close();
	}, 1000);
};

init();

const amqp = require("amqplib");

const init = async () => {
	const connection = await amqp.connect("amqp://localhost");
	const channel = await connection.createChannel();

	const queue = "belajar_rabbitmq";

	await channel.assertQueue(queue, {
		durable: true,
	});

	channel.consume(
		queue,
		(message) => {
			console.log(
				`Pesan diterima dari queue ${queue} : ${message.content.toString()}`
			);
		},
		{ noAck: true }
	);
};

init();

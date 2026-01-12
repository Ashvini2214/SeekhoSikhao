const Message = require('./models/Message');

module.exports = (io) => {
    io.on('connection', (socket) => {
        console.log('User connected:', socket.id);

        socket.on('join_chat', (swapRequestId) => {
            socket.join(swapRequestId);
            console.log(`User ${socket.id} joined chat ${swapRequestId}`);
        });

        socket.on('send_message', async (data) => {
            const { swapRequestId, senderId, content } = data;

            // Save to DB
            try {
                const message = new Message({ swapRequestId, senderId, content });
                await message.save();

                // Broadcast to room
                io.to(swapRequestId).emit('receive_message', message);
            } catch (err) {
                console.error('Error saving message:', err);
            }
        });

        socket.on('typing', (data) => {
            socket.to(data.swapRequestId).emit('user_typing', data.senderId);
        });

        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
        });
    });
};

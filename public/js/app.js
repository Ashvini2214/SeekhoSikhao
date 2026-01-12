console.log('Skill Swap App Loaded');
const socket = io();

socket.on('connect', () => {
    console.log('Connected to server via Socket.io');
});

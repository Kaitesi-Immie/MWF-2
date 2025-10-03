const socket = io();
socket.on('updateDashboard',()=>{
  location.reload();
});

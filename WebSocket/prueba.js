const { exec } = require('child_process');
console.log(process.env.PATH);
exec('ffmpeg', (error, stdout, stderr) => {
  if (error) {
    console.error('Error executing ffmpeg:', error);
    return;
  }
  console.log('FFmpeg version output:', stdout);
});

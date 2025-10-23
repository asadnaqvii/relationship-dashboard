// Get local network IP address for QR code sharing
export function getLocalNetworkUrl(): string {
  // This will work when running locally on your machine
  const port = window.location.port || '3000';
  const protocol = window.location.protocol;

  // Get hostname (this will be localhost when developing)
  const hostname = window.location.hostname;

  // If on localhost, provide instructions for local network access
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    // Return a placeholder that will be replaced with actual IP
    return `${protocol}//[YOUR-LOCAL-IP]:${port}`;
  }

  // If already on network IP, return current URL
  return window.location.href;
}

// Instructions for finding local IP
export function getNetworkInstructions(): string[] {
  const isWindows = navigator.platform.indexOf('Win') > -1;
  const isMac = navigator.platform.indexOf('Mac') > -1;

  if (isWindows) {
    return [
      'Open Command Prompt (cmd)',
      'Type: ipconfig',
      'Find "IPv4 Address" (e.g., 192.168.1.xxx)',
      'Replace [YOUR-LOCAL-IP] with this address'
    ];
  } else if (isMac) {
    return [
      'Open Terminal',
      'Type: ifconfig | grep inet',
      'Find IP like 192.168.1.xxx',
      'Replace [YOUR-LOCAL-IP] with this address'
    ];
  } else {
    return [
      'Open Terminal',
      'Type: hostname -I or ip addr',
      'Find IP like 192.168.1.xxx',
      'Replace [YOUR-LOCAL-IP] with this address'
    ];
  }
}
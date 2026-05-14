const fs = require('fs');

const appFile = 'src/App.tsx';
let content = fs.readFileSync(appFile, 'utf8');

// Global background colors
content = content.replace(/#fffcf5/g, '#f4f9f9'); // Beige -> Airy cloud
content = content.replace(/#ffccd5/g, '#e6f0fa'); // Light pink -> Sky blue
content = content.replace(/#9d174d/g, '#4a6b5d'); // Deep crimson -> Moss green

// Tailwind utility colors (pink -> serene blues/greens)
content = content.replace(/selection:bg-pink-200/g, 'selection:bg-blue-100');
content = content.replace(/border-pink-100/g, 'border-blue-100');
content = content.replace(/bg-pink-100/g, 'bg-blue-50');
content = content.replace(/bg-pink-50/g, 'bg-emerald-50');
content = content.replace(/text-pink-700/g, 'text-slate-600');
content = content.replace(/text-pink-300/g, 'text-blue-400');
content = content.replace(/ring-pink-100/g, 'ring-blue-100');
content = content.replace(/bg-pink-400/g, 'bg-blue-400');
content = content.replace(/bg-pink-500/g, 'bg-blue-500');
content = content.replace(/hover:bg-pink-600/g, 'hover:bg-blue-600');
content = content.replace(/border-pink-200/g, 'border-blue-200');
content = content.replace(/text-pink-500/g, 'text-blue-500');

// Fix folder colors explicitly
content = content.replace(/bg-\[#f3f0ff\]/g, 'bg-[#f0f4fa]'); // Calendar
content = content.replace(/text-\[#5e41b0\]/g, 'text-[#4b6080]'); 

content = content.replace(/bg-\[#fdf5e6\]/g, 'bg-[#fdf5e6]'); // Letters - keep it warm
content = content.replace(/text-\[#880e4f\]/g, 'text-[#8b7355]'); 

content = content.replace(/bg-\[#fdf3e2\]/g, 'bg-[#f6f0eb]'); // Tracker
content = content.replace(/text-\[#4d0421\]/g, 'text-[#6b5b4b]'); 

content = content.replace(/bg-\[#ffcdd2\]/g, 'bg-[#e6f0e6]'); // Voice
content = content.replace(/text-\[#b71c1c\]/g, 'text-[#4b6b4b]'); 

content = content.replace(/bg-\[#f48fb1\]/g, 'bg-[#c3d1e6]'); // Games
// games text is white

content = content.replace(/bg-\[#f1f8e9\]/g, 'bg-[#e6f0e6]'); // Gratitude
content = content.replace(/text-\[#33691e\]/g, 'text-[#3b5e4a]'); 

// Write back
fs.writeFileSync(appFile, content, 'utf8');
console.log('App.tsx colors successfully updated!');

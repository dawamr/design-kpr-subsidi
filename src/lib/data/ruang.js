export const ROOM_STYLE = {
  living:{fill:"#f2d8a7",floor:0xe8cf9f,label:"Ruang tamu"},
  family:{fill:"#cfe3c0",floor:0xc4dcb2,label:"Ruang keluarga"},
  bed1:{fill:"#c9d9ec",floor:0xbccfe6,label:"Kamar tidur utama"},
  bed2:{fill:"#d9cdea",floor:0xcfc2e2,label:"Kamar tidur anak"},
  kitchen:{fill:"#f4c6a5",floor:0xeeb894,label:"Dapur"},
  bath:{fill:"#bfe0e2",floor:0xaed6d9,label:"Kamar mandi"},
  dining:{fill:"#f0dfae",floor:0xe6d29b,label:"Ruang makan"},
  laundry:{fill:"#d5e4d8",floor:0xc6d8cb,label:"Area cuci"},
  work:{fill:"#e8d5c4",floor:0xdec7ae,label:"Sudut kerja"},
  stair:{fill:"#dcd6cb",floor:0xcfc8ba,label:"Tangga"}
};
export function R(name,type,x,y,w,d,note){return{name:name,type:type,x:x,y:y,w:w,d:d,note:note||""};}

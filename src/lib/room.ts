const getLikedKey = (roomName: string) => `liked_room_${roomName}`;

export const isRoomLiked = (roomName: string): boolean => {
  return localStorage.getItem(getLikedKey(roomName)) === 'true';
};

export const toggleRoomLike = (roomName: string): boolean => {
  const current = isRoomLiked(roomName); 
  const newState = !current;
  localStorage.setItem(getLikedKey(roomName), String(newState));
  return newState;
};

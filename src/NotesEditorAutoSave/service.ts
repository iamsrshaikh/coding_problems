interface Note {
  id: string,
  title: string;
  content: string;
}

export const saveNote = (note: Note) => {
  return new Promise<{data: Note; savedAt: string }>((resolve, reject) => {

    setTimeout(() => {
      const isSuccess =  Math.random() > 0.2;

      if(isSuccess){
        resolve({
            data: note,
            savedAt: new Date().toISOString()
        })
      }
      else{
        reject(new Error('Failed to save notes'))
      }
    }, 1500)
  });
};

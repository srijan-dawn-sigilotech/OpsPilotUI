// export const setToLocalStorage = (key: string, value: unknown) => {
//     localStorage.setItem(key, JSON.stringify(value))
// }

// export const getFromLocalStorage = (key: string) => {
//    let val =  localStorage.getItem(key)
//    if(val){
//     val = JSON.parse(val) 
//    }
//    return val
// }

export const setToLocalStorage = <T>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getFromLocalStorage = <T>(key: string): T | null => {
  const val = localStorage.getItem(key);

  if (!val) return null;

  try {
    return JSON.parse(val) as T;
  } catch {
    return null;
  }
};
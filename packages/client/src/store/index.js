import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import createPostSlice from './post-slice';

/**
 * Using zustands create function
 *
 * @param devtools | A function that takes set
 * @returns Store | An object with multiple keys
 */

const useStore = create(devtools(immer((...args) => {
  return {
    postSlice: createPostSlice(...args),
  };
})));

export default useStore;

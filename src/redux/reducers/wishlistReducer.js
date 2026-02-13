import { SET_WISHLIST } from "../actions/wishlistActions";

const initState = { wishlistItems: [] };

const wishlistReducer = (state = initState, action) => {
  if (action.type === SET_WISHLIST) {
    return { ...state, wishlistItems: action.payload };
  }
  return state;
};

export default wishlistReducer;

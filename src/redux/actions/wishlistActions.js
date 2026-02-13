import WebService from '../../util/webService';
import constant from '../../util/constant';
import { setLoader } from './loaderActions';

export const SET_WISHLIST = "SET_WISHLIST";

export const getWishlist = (customerId) => {
  return async dispatch => {
    try {
      let action = constant.ACTION.CUSTOMER + customerId + '/wishlist';
      let response = await WebService.get(action);
      dispatch({ type: SET_WISHLIST, payload: response.items || [] });
    } catch (error) {
      dispatch({ type: SET_WISHLIST, payload: [] });
    }
  };
};

export const addToWishlist = (customerId, productId, addToast) => {
  return async dispatch => {
    dispatch(setLoader(true));
    try {
      let action = constant.ACTION.CUSTOMER + customerId + '/wishlist/product/' + productId;
      await WebService.post(action, {});
      dispatch(getWishlist(customerId));
      if (addToast) {
        addToast("Added to wishlist", { appearance: "success", autoDismiss: true });
      }
    } catch (error) {
      if (addToast) {
        addToast("Failed to add to wishlist", { appearance: "error", autoDismiss: true });
      }
    }
    dispatch(setLoader(false));
  };
};

export const removeFromWishlist = (customerId, productId, addToast) => {
  return async dispatch => {
    dispatch(setLoader(true));
    try {
      let action = constant.ACTION.CUSTOMER + customerId + '/wishlist/product/' + productId;
      await WebService.delete(action);
      dispatch(getWishlist(customerId));
      if (addToast) {
        addToast("Removed from wishlist", { appearance: "success", autoDismiss: true });
      }
    } catch (error) {
      if (addToast) {
        addToast("Failed to remove from wishlist", { appearance: "error", autoDismiss: true });
      }
    }
    dispatch(setLoader(false));
  };
};

export const clearWishlist = (customerId) => {
  return async dispatch => {
    dispatch(setLoader(true));
    try {
      let action = constant.ACTION.CUSTOMER + customerId + '/wishlist';
      await WebService.delete(action);
      dispatch({ type: SET_WISHLIST, payload: [] });
    } catch (error) {}
    dispatch(setLoader(false));
  };
};

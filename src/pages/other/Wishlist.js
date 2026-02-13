import React, { Fragment, useEffect } from "react";
import { Link } from "react-router-dom";
import { useToasts } from "react-toast-notifications";
import MetaTags from "react-meta-tags";
import { connect } from "react-redux";
import { multilanguage } from "redux-multilanguage";
import Layout from "../../layouts/Layout";
import { getWishlist, removeFromWishlist, clearWishlist } from "../../redux/actions/wishlistActions";

const Wishlist = ({ userData, wishlistItems, getWishlist, removeFromWishlist, clearWishlist, strings }) => {
  const { addToast } = useToasts();

  useEffect(() => {
    if (userData && userData.id) {
      getWishlist(userData.id);
    }
  }, [userData, getWishlist]);

  return (
    <Fragment>
      <MetaTags>
        <title>Wishlist</title>
      </MetaTags>
      <Layout headerTop="visible">
        <div className="cart-main-area pt-90 pb-100">
          <div className="container">
            <h3 className="cart-page-title">Your Wishlist</h3>
            {!userData || !userData.id ? (
              <div className="row">
                <div className="col-lg-12">
                  <div className="item-empty-area text-center">
                    <div className="item-empty-area__icon mb-30">
                      <i className="fa fa-heart-o"></i>
                    </div>
                    <div className="item-empty-area__text">
                      Please <Link to="/login">login</Link> to view your wishlist
                    </div>
                  </div>
                </div>
              </div>
            ) : wishlistItems.length === 0 ? (
              <div className="row">
                <div className="col-lg-12">
                  <div className="item-empty-area text-center">
                    <div className="item-empty-area__icon mb-30">
                      <i className="fa fa-heart-o"></i>
                    </div>
                    <div className="item-empty-area__text">
                      No items in wishlist <br />
                      <Link to="/">Shop Now</Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Fragment>
                <div className="row">
                  <div className="col-12">
                    <div className="table-content table-responsive cart-table-content">
                      <table>
                        <thead>
                          <tr>
                            <th>Image</th>
                            <th>Product Name</th>
                            <th>SKU</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {wishlistItems.map((item, index) => (
                            <tr key={index}>
                              <td className="product-thumbnail">
                                {item.product.images && item.product.images.length > 0 ? (
                                  <img src={item.product.images[0].imageUrl} alt="" style={{ width: "80px" }} />
                                ) : (
                                  <span>No image</span>
                                )}
                              </td>
                              <td className="product-name">
                                <Link to={"/product/" + (item.product.description ? item.product.description.friendlyUrl : item.product.id)}>
                                  {item.product.description ? item.product.description.name : item.product.sku}
                                </Link>
                              </td>
                              <td className="product-price-cart">
                                <span className="amount">{item.product.sku}</span>
                              </td>
                              <td className="product-remove">
                                <button onClick={() => removeFromWishlist(userData.id, item.product.id, addToast)}>
                                  <i className="fa fa-times"></i>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="row mt-20">
                  <div className="col-lg-12">
                    <div className="cart-shiping-update-wrapper">
                      <button className="btn btn-danger" onClick={() => clearWishlist(userData.id)}>
                        Clear Wishlist
                      </button>
                    </div>
                  </div>
                </div>
              </Fragment>
            )}
          </div>
        </div>
      </Layout>
    </Fragment>
  );
};

const mapStateToProps = (state) => {
  return {
    userData: state.userData.userData,
    wishlistItems: state.wishlistData.wishlistItems,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    getWishlist: (customerId) => dispatch(getWishlist(customerId)),
    removeFromWishlist: (customerId, productId, addToast) =>
      dispatch(removeFromWishlist(customerId, productId, addToast)),
    clearWishlist: (customerId) => dispatch(clearWishlist(customerId)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(multilanguage(Wishlist));

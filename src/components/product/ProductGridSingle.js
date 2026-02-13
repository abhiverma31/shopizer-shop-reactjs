import PropTypes from "prop-types";
import React, { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import { useToasts } from "react-toast-notifications";
import { connect } from "react-redux";
import ProductModal from "./ProductModal";
import { setProductID } from "../../redux/actions/productActions";
import { addToWishlist } from "../../redux/actions/wishlistActions";

const ProductGridSingleTwo = ({
  product,
  addToCart,
  cartData,
  sliderClassName,
  spaceBottomClass,
  colorClass,
  titlePriceClass,
  defaultStore,
  setProductID,
  userData,
  wishlistItems,
  addToWishlist
}) => {
  const [modalShow, setModalShow] = useState(false);
  const { addToast } = useToasts();

  const finalProductPrice = product.originalPrice;
  const finalDiscountedPrice = product.finalPrice;
  const onClickProductDetails = (id) => {
    setProductID(id);
  };

  const wishlistItem = wishlistItems.find(
    (item) => item.product && item.product.id === product.id
  );

  return (
    <Fragment>
      <div
        className={`col-xl-3 col-md-6 col-lg-4 col-sm-6 ${sliderClassName ? sliderClassName : ""}`}>
        <div
          className={`product-wrap-2 ${spaceBottomClass ? spaceBottomClass : ""} ${colorClass ? colorClass : ""} `}>
          <div className="product-img">
            <Link to={process.env.PUBLIC_URL + "/product/" + product.description.friendlyUrl} onClick={() => onClickProductDetails(product.id)}>
              {product.images && product.images.length > 0 ? (
                <img src={product.images[0].imageUrl} alt="" />
              ) : (
                <div style={{ height: "200px", background: "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <i className="fa fa-picture-o" style={{ fontSize: "40px", color: "#ccc" }}></i>
                </div>
              )}
            </Link>

            <div className="product-action-2">
              <Link
                to={`product/${product.description.friendlyUrl}`} onClick={() => onClickProductDetails(product.id)} title="Select options">
                <i className="fa fa-cog"></i>
              </Link>
              {
                product.available && product.canBePurchased && product.visible && product.quantity > 0 &&
                <button
                  onClick={() => addToCart(product, addToast, cartData, 1, defaultStore, userData)}
                  className="active"
                  title="Add to cart">
                  <i className="fa fa-shopping-cart"></i>{" "}
                </button>
              }

              <button onClick={() => setModalShow(true)} title="Quick View">
                <i className="fa fa-eye"></i>
              </button>

              {userData && (
                <button
                  className={wishlistItem ? "active" : ""}
                  disabled={wishlistItem !== undefined}
                  title={wishlistItem ? "Added to wishlist" : "Add to wishlist"}
                  onClick={() => addToWishlist(userData.id, product.id, addToast)}
                >
                  <i className="fa fa-heart-o"></i>
                </button>
              )}
            </div>
          </div>
          <div className="product-content-2">
            <div className={`title-price-wrap-2 ${titlePriceClass ? titlePriceClass : ""}`}>
              <h3>
                <Link to={process.env.PUBLIC_URL + "/product/" + product.description.friendlyUrl} onClick={() => onClickProductDetails(product.id)}>
                  {product.description.name}
                </Link>
              </h3>
              <div className="price-2">
                {product.discounted ? (
                  <Fragment>
                    <span>{finalDiscountedPrice}</span>{" "}
                    <span className="old">{finalProductPrice}</span>
                  </Fragment>
                ) : (
                  <span>{finalProductPrice} </span>
                )}
              </div>
            </div>
            <div className="pro-wishlist-2">
              <button
                className={wishlistItem ? "active" : ""}
                disabled={!userData || wishlistItem !== undefined}
                title={wishlistItem ? "Added to wishlist" : "Add to wishlist"}
                onClick={() => userData && addToWishlist(userData.id, product.id, addToast)}
              >
                <i className="fa fa-heart-o" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <ProductModal
        show={modalShow}
        onHide={() => setModalShow(false)}
        product={product}
        defaultStore={defaultStore}
        finalproductprice={finalProductPrice}
        finaldiscountedprice={finalDiscountedPrice}
        addtocart={addToCart}
        cartData={cartData}
        userData={userData}
        addtoast={addToast}
      />
    </Fragment>
  );
};

ProductGridSingleTwo.propTypes = {
  addToCart: PropTypes.func,
  addToWishlist: PropTypes.func,
  product: PropTypes.object,
  sliderClassName: PropTypes.string,
  spaceBottomClass: PropTypes.string,
  colorClass: PropTypes.string,
  titlePriceClass: PropTypes.string,
};

const mapStateToProps = (state) => {
  return {
    defaultStore: state.merchantData.defaultStore,
    wishlistItems: state.wishlistData.wishlistItems,
  };
};
const mapDispatchToProps = (dispatch) => {
  return {
    setProductID: (value) => {
      dispatch(setProductID(value));
    },
    addToWishlist: (customerId, productId, addToast) => {
      dispatch(addToWishlist(customerId, productId, addToast));
    },
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(ProductGridSingleTwo);

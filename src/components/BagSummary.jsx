import { useSelector } from "react-redux";
import AddedItem from "./AddedItem";
import EmptyCart from "./EmptyCart";

const BagSummary = ({ obj_items }) => {
  const numberOfItems = useSelector((store) => store.bag_slice).length;
  let originalPrice = 0;
  let currentPrice = 0;
  let discountedPrice = 0;
  let totalAmount = 0;
  obj_items.forEach((items) => {
    originalPrice += items.original_price;
    currentPrice += items.current_price;
    discountedPrice += originalPrice - currentPrice;
    totalAmount += currentPrice + 99;
  });

  return (
    <div
      className="container py-5 mt-3 rounded-3"
      style={{ backgroundColor: "#f8f8ce59", minHeight: "70vh" }}
    >
      {!numberOfItems ? (
        <EmptyCart />
      ) : (
        <div className="row g-4">
          {/* Left Side - Items */}
          <h5 className="fw-bold text-dark">
            My Shopping Bag ({numberOfItems} Items)
          </h5>
          <div
            className="col-lg-7 overflow-auto"
            style={{ maxHeight: "370px", minHeight: "auto" }}
          >
            {obj_items.map((all_data) => (
              <AddedItem obj_items={all_data} />
            ))}
          </div>

          {/* Right Side - Price Summary */}
          <div className="col-lg-5">
            <h5 className="fw-bold mb-4 text-center text-dark">
              PRICE DETAILS ({numberOfItems} Items)
            </h5>
            <div
              className="card border-0 shadow-sm rounded-4 p-4"
              style={{ backgroundColor: "#fff", height: "320px" }}
            >
              <div className="d-flex justify-content-between mb-2">
                <span>Original MRP</span>
                <span>Rs {originalPrice}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Current MRP</span>
                <span>Rs {currentPrice}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Discounted MRP</span>
                <span className="text-success">-Rs {discountedPrice}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Convenience Fee</span>
                <span>Rs 99</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-3">
                <strong>Total Amount</strong>
                <strong>Rs {totalAmount}</strong>
              </div>

              <button
                type="button"
                className="btn w-100 fw-semibold text-white py-2 order_btn"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BagSummary;

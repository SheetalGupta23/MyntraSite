import { useDispatch, useSelector } from "react-redux";
import { bagAction } from "../store/bagSlice";

const HomeItem = ({ allData }) => {
  const dispatch = useDispatch();
  const totalStoredArray = useSelector((store) => store.bag_slice);
  const removeItem = totalStoredArray.indexOf(allData.id) !== -1;
  const add_to_cart = () => {
    dispatch(bagAction.add_to_bag(allData.id));
  };
  const remove_from_cart = () => {
    dispatch(bagAction.remove_from_bag(allData.id));
  };
  return (
    <>
      <div className="card" style={{ width: "18rem" }}>
        <div style={{ height: "150px" }}>
          <img src={allData.image} className="card-img-top" alt="images" />
        </div>

        <div className="card-body bg-light">
          <h6 className="card-title">
            {allData.rating.stars} ⭐ | {allData.rating.count}
          </h6>

          <strong className="card-text">{allData.company}</strong>
          <p>{allData.item_name}</p>
          <div className="price-section mt-2">
            <span className="current-price">₹{allData.current_price}</span>
            <span className="original-price">₹{allData.original_price}</span>
            <span className="discount-tag">
              {allData.discount_percentage}% OFF
            </span>
          </div>

          {!removeItem ? (
            <button
              type="button"
              className="btn btn-gradient w-100 shadow fw-bold text-light"
              onClick={add_to_cart}
            >
              Add to Bag ❤️
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-remove w-100 shadow fw-bold text-light"
              onClick={remove_from_cart}
            >
              Remove Item 💔
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default HomeItem;

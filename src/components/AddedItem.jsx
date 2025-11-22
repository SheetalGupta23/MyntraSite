import { MdDelete } from "react-icons/md";
import { useDispatch } from "react-redux";
import { bagAction } from "../store/bagSlice";

const AddedItem = ({ obj_items }) => {
  const dispatch = useDispatch();
  const delete_function = () => {
    dispatch(bagAction.remove_from_bag(obj_items.id));
  };
  return (
    <>
      {/* Card 1 */}

      <div
        className="card mb-3 shadow-sm border-0 rounded-4 overflow-hidden"
        style={{ transition: "0.3s" }}
        key={obj_items.id}
      >
        <div className="row g-0 align-items-center">
          <div className="col-md-4">
            <img
              src={obj_items.image}
              alt="Product"
              className="img-fluid rounded-start"
              style={{
                height: "200px",
                width: "100%",
                objectFit: "cover",
              }}
            />
          </div>
          <div className="col-md-8">
            <div className="card-body position-relative">
              <span
                className="position-absolute top-0 end-0 text-danger fs-5 me-2 mt-2"
                style={{ cursor: "pointer" }}
                onClick={() => delete_function(obj_items.id)}
              >
                <MdDelete />
              </span>
              <h6 className="fw-bold text-dark mb-1">{obj_items.company}</h6>
              <p className="text-muted mb-1">{obj_items.item_name}</p>
              <p className="mb-1">
                <strong className="text-dark me-2">
                  Rs {obj_items.current_price}
                </strong>
                <strike className="text-muted">
                  Rs {obj_items.original_price}
                </strike>{" "}
                <span className="text-success fw-semibold">
                  ({obj_items.discount_percentage}% OFF)
                </span>
              </p>
              <p className="text-muted small mb-1">
                <strong>{obj_items.return_period} days</strong> return available
              </p>
              <p className="text-muted small">
                Delivery by <strong>{obj_items.delivery_date}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddedItem;

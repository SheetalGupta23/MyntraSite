import { MdDelete } from "react-icons/md";

const WishlistItem = ({ obj_items }) => {
  return (
    <>
      <div
        className="container py-5 mt-3 rounded-3"
        style={{ backgroundColor: "#f8f8ce59", minHeight: "70vh" }}
      >
        <div className="row g-4">
          {/* Left Side - Items */}
          <h5 className="fw-bold text-dark">My Shopping Bag (2 Items)</h5>
          <div
            className="col-lg-7 overflow-auto"
            style={{ maxHeight: "370px", minHeight: "auto" }}
          >
            {/* Card 1 */}
            {obj_items.map((all_data) => (
              <div
                className="card mb-3 shadow-sm border-0 rounded-4 overflow-hidden"
                style={{ transition: "0.3s" }}
                key={all_data.id}
              >
                <div className="row g-0 align-items-center">
                  <div className="col-md-4">
                    <img
                      src={all_data.image}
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
                      <h6 className="fw-bold text-dark mb-1">
                        {all_data.company}
                      </h6>
                      <p className="text-muted mb-1">{all_data.item_name}</p>
                      <p className="mb-1">
                        <strong className="text-dark me-2">
                          Rs {all_data.current_price}
                        </strong>
                        <strike className="text-muted">
                          Rs {all_data.original_price}
                        </strike>{" "}
                        <span className="text-success fw-semibold">
                          ({all_data.discount_percentage}% OFF)
                        </span>
                      </p>
                      <p className="text-muted small mb-1">
                        <strong>{all_data.return_period} days</strong> return
                        available
                      </p>
                      <p className="text-muted small">
                        Delivery by <strong>{all_data.delivery_date}</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default WishlistItem;

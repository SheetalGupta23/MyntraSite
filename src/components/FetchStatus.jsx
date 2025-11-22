import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemAction } from "../store/itemSlice";
import Loader from "./Loader";
import { fetchAction } from "../store/fetchSlice";

const FetchStatus = () => {
  const fetchItemStatus = useSelector((store) => store.fetch_data);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchItemStatus.fetchFinished) return;

    fetch("http://localhost:8080/items")
      .then((res) => res.json())
      .then((data) => {
        dispatch(itemAction.addItem(data.items));
        dispatch(fetchAction.fetchFinished());
      })
      .catch((error) => {
        console.error("Error occurred", error);
        dispatch(fetchAction.fetchFinished());
      });
  }, [dispatch, fetchItemStatus.fetchFinished]);

  if (!fetchItemStatus.fetchFinished) {
    return <Loader />;
  }

  return null;
};

export default FetchStatus;

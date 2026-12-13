// Feature: Ratings and Reviews
// Owner: 2418900
import { useEffect, useState } from "react";
import {
  collection,
  doc,
  onSnapshot,
  query,
  setDoc,
  serverTimestamp,
  where,
} from "firebase/firestore";
import { db } from "../../firebase.js";

//  Using setDoc(order.id) so 1 review per order is enforced
export async function submitRatingReview(user, order, details) {
  await setDoc(doc(db, "reviews", order.id), {
    orderId: order.id,
    vendorId: order.vendorId,
    rating: Number(details.rate),
    review: details.review.trim(),
    userId: user.uid,
    studentName: order.studentName || user?.displayName || "Student",
    timestamp: serverTimestamp(),
  });
}

// Custom hook with onSnapshot + unsubscribe for your shop's reviews
export function useRatings(vendorId) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!vendorId) return;
    const q = query(
      collection(db, "reviews"),
      where("vendorId", "==", vendorId),
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort(
        (a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0),
      );
      setReviews(list);
    });
    return () => unsubscribe();
  }, [vendorId]);

  return { reviews };
}

export function useMyReviewedOrders(userId) {
  const [reviewedMap, setReviewedMap] = useState({});

  useEffect(() => {
    if (!userId) return;
    const q = query(collection(db, "reviews"), where("userId", "==", userId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const map = {};
      snapshot.docs.forEach((d) => {
        map[d.id] = d.data(); // key is orderId
      });
      setReviewedMap(map);
    });
    return () => unsubscribe();
  }, [userId]);

  return reviewedMap;
}

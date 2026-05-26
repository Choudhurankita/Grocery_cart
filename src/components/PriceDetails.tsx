interface Props {
  totalPrice: number;
  thresholdDiscount: number;
  couponDiscount: number;
  finalPrice: number;
}

const PriceDetails = ({
  totalPrice,
  thresholdDiscount,
  couponDiscount,
  finalPrice,
}: Props) => {
  return (
    <div className="space-y-2 mt-4">
      <p>Total Price: ₹{totalPrice}</p>
      <p>
        Threshold Discount: ₹
        {thresholdDiscount.toFixed(2)}
      </p>

      <p>Coupon Discount: {couponDiscount}%</p>

      <h2 className="text-2xl font-bold">
        Final Price: ₹{finalPrice.toFixed(2)}
      </h2>
    </div>
  );
};

export default PriceDetails;
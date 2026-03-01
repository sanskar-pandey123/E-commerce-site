import { useState, useContext, useMemo } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const { buyNowItem, setOrderData, addOrder } = useContext(CartContext);
  const navigate = useNavigate();

  /* ---------------- PHONE ---------------- */
  const [phones, setPhones] = useState(["9752179918"]);
  const [newPhone, setNewPhone] = useState("");
  const [selectedPhone, setSelectedPhone] = useState("9752179918");

  const addPhone = () => {
    if (!/^\d{10}$/.test(newPhone)) {
      return alert("Enter valid 10 digit phone number");
    }
    if (!phones.includes(newPhone)) {
      setPhones([...phones, newPhone]);
      setSelectedPhone(newPhone);
      setNewPhone("");
    }
  };

  const deletePhone = (phone) => {
    const updated = phones.filter((p) => p !== phone);
    setPhones(updated);
    if (selectedPhone === phone) setSelectedPhone(updated[0] || "");
  };

  /* ---------------- ADDRESS ---------------- */
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    address: "",
    pincode: "",
    city: "",
    state: "",
    country: "India",
  });

  const handleForm = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const isAddressFormValid = useMemo(() => {
    return (
      form.name &&
      /^\d{10}$/.test(form.mobile) &&
      form.address &&
      /^\d{6}$/.test(form.pincode) &&
      form.city &&
      form.state
    );
  }, [form]);

  const addAddress = () => {
    if (!isAddressFormValid) {
      return alert("Please fill all address fields correctly");
    }

    const newObj = { ...form, id: Date.now() };
    setAddresses([...addresses, newObj]);
    setSelectedAddress(newObj.id);

    setForm({
      name: "",
      mobile: "",
      address: "",
      pincode: "",
      city: "",
      state: "",
      country: "India",
    });
  };

  const deleteAddress = (id) => {
    const updated = addresses.filter((a) => a.id !== id);
    setAddresses(updated);
    if (selectedAddress === id) setSelectedAddress(updated[0]?.id || null);
  };

  /* ---------------- VALIDATION ---------------- */
  const isCheckoutValid = useMemo(() => {
    return (
      buyNowItem &&
      selectedPhone &&
      addresses.length > 0 &&
      selectedAddress
    );
  }, [buyNowItem, selectedPhone, addresses, selectedAddress]);

  /* ---------------- PLACE ORDER ---------------- */
  const placeOrder = () => {
    if (!isCheckoutValid) {
      return alert("Please complete all required details");
    }

    const selectedAddressObj = addresses.find(
      (a) => a.id === selectedAddress
    );

    const order = {
      orderId: Date.now(),
      phone: selectedPhone,
      address: selectedAddressObj,
      item: buyNowItem,
      total: buyNowItem.price + 79,
      status: "Placed",
      placedAt: new Date().toLocaleString(),
    };

    setOrderData(order);
    addOrder(order);
    navigate("/order-confirm");
  };

  if (!buyNowItem) return <h2>No item selected for Buy Now</h2>;

  return (
    <div className="checkout-container">
      <div className="left-section">

        {/* PHONE */}
        <h3>1. LOGIN / PHONE *</h3>
        <div className="box">
          {phones.map((phone) => (
            <div
              key={phone}
              className={`phone-item ${
                selectedPhone === phone ? "active" : ""
              }`}
            >
              <p onClick={() => setSelectedPhone(phone)}>+91 {phone}</p>
              <button onClick={() => deletePhone(phone)}>Delete</button>
            </div>
          ))}

          <div className="add-phone-box">
            <input
              type="text"
              placeholder="Add 10 digit phone"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
            />
            <button onClick={addPhone}>Add</button>
          </div>

          {!selectedPhone && (
            <p className="mandatory-error">All fields are mandatory</p>
          )}
        </div>

        {/* ADDRESS */}
        <h3>2. DELIVERY ADDRESS *</h3>
        <div className="box">
          {addresses.map((a) => (
            <div
              key={a.id}
              className={`address-item ${
                selectedAddress === a.id ? "active" : ""
              }`}
              onClick={() => setSelectedAddress(a.id)}
            >
              <p><strong>{a.name}</strong> | {a.mobile}</p>
              <p>{a.address}, {a.city}, {a.state} - {a.pincode}</p>
              <button onClick={() => deleteAddress(a.id)}>Delete</button>
            </div>
          ))}

          <div className="add-address-box">
            <input name="name" placeholder="Full Name *" value={form.name} onChange={handleForm} />
            <input name="mobile" placeholder="Phone *" value={form.mobile} onChange={handleForm} />
            <input name="address" placeholder="Address *" value={form.address} onChange={handleForm} />
            <input name="pincode" placeholder="Pincode *" value={form.pincode} onChange={handleForm} />
            <input name="city" placeholder="City *" value={form.city} onChange={handleForm} />
            <input name="state" placeholder="State *" value={form.state} onChange={handleForm} />
            <input value="India" readOnly />

            <button disabled={!isAddressFormValid} onClick={addAddress}>
              Add Address
            </button>

            {!isAddressFormValid && (
              <p className="mandatory-error">All fields are mandatory</p>
            )}
          </div>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="right-section">
        <h3>ORDER SUMMARY</h3>

        <div className="box order-box">
          <img src={buyNowItem.image} alt="" />
          <div>
            <p>{buyNowItem.name}</p>
            <p>₹{buyNowItem.price}</p>
          </div>
        </div>

        <h3>PRICE DETAILS</h3>
        <p>Price <span>₹{buyNowItem.price}</span></p>
        <p>Promise Fee <span>₹79</span></p>
        <hr />
        <h2>Total Payable <span>₹{buyNowItem.price + 79}</span></h2>

        {!isCheckoutValid && (
          <p className="mandatory-error">All fields are mandatory</p>
        )}

        <button
          className="place-order-btn"
          disabled={!isCheckoutValid}
          onClick={placeOrder}
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;

import { useState, useEffect } from "react"
import { ordersContainer, ordersTable, loading } from './styles/OrdersPage.module.css'
import EditableCell from "../helper_components/EditableCells"
export default function Order() {

    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [pageNumber, setPageNumber] = useState(1)
    const [editingOrderId, setEditingOrderId] = useState(null)
    const [editedValues, setEditedValues] = useState({})
    const [showPopup, setShowPopup] = useState(false)

    useEffect(() => {
        fetchOrders()
    }, [pageNumber]);

    const fetchOrders = async () => {
        console.log(localStorage.token)
        const response = await fetch(`https://localhost:7142/api/Orders?pageNumber=${pageNumber}&pageSize=10`, {
            method: "GET",
            headers: {
                Accept: "*/*",
                Authorization: `Bearer ${localStorage.token}`,
            },
        }
        );

        const data = await response.json()
        setOrders(data.data.items)
        setLoading(false)
    }

    function getOrderEdit(id) {
        setEditingOrderId(id)
    }

    const update = async (order) => {

        console.log('Final Edited Values:')
        console.log(editedValues)

        const payload = {
            ...editedValues,
            shipperId: order.shipperId,
            shipCity: order.shipCity,
            freight: order.freight,
            requiredDate: order.requiredDate
        }

        console.log('Payload Values')
        console.log(payload)
        const response = await fetch(`https://localhost:7142/api/Orders/${order.orderId}`, {

            method: "PUT",
            headers: {
                'Content-Type': 'application/json',
                Accept: "*/*",
                Authorization: `Bearer ${localStorage.token}`,
            },
            body: JSON.stringify(payload)
        })

        const data = await response.json()
        setEditingOrderId(null)

    }

    function editOrder(order) {
        setEditingOrderId(order.orderId)

        setEditedValues({
            custId: order.custId,
            empId: order.employeeId,
            shipCountry: order.shipCountry,
            shipAddress: order.shipAddress,
            orderDate: order.orderDate,
            shippedDate: order.shippedDate
        })
    }

    return (
        <div className={ordersContainer}>
            {loading && <div className={loading}>Loading...</div>}
            <table className={ordersTable}>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer ID</th>
                        <th>Employee ID</th>
                        <th>Order Date</th>
                        <th>Ship Country</th>
                        <th>Ship Address</th>
                        <th>Shipped Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.map((order) => (
                        <tr key={order.orderId}>
                            <EditableCell
                                editing={editingOrderId === order.orderId}
                                value={order.orderId}
                                editable={false}
                            />

                            <EditableCell
                                editing={editingOrderId === order.orderId}
                                value={order.custId}
                                editable={true}
                                onChange={(e) => setEditedValues({ ...editedValues, custId: e.target.value })}
                            />

                            <EditableCell
                                editing={editingOrderId === order.orderId}
                                value={order.employeeId}
                                editable={true}
                                onChange={(e) => setEditedValues({ ...editedValues, empId: e.target.value })}
                            />

                            <EditableCell
                                editing={editingOrderId === order.orderId}
                                value={
                                    new Date(order.orderDate).toLocaleDateString()
                                }
                                editable={true}
                                onChange={(e) => setEditedValues({ ...editedValues, orderDate: new Date(e.target.value).toISOString() })}
                            />

                            <EditableCell
                                editing={editingOrderId === order.orderId}
                                value={order.shipCountry}
                                editable={true}
                                onChange={(e) => setEditedValues({ ...editedValues, shipCountry: e.target.value })}
                            />

                            <EditableCell
                                editing={editingOrderId === order.orderId}
                                value={order.shipAddress}
                                editable={true}
                                onChange={(e) => setEditedValues({ ...editedValues, shipAddress: e.target.value })}
                            />

                            <EditableCell
                                editing={editingOrderId === order.orderId}
                                value={
                                    new Date(order.shippedDate).toLocaleDateString()
                                }
                                editable={true}
                                onChange={(e) => {
                                    const [month, day, year] =
                                        e.target.value.split("/");

                                    const isoDate = new Date(
                                        Date.UTC(year, month - 1, day)
                                    ).toISOString();

                                    setEditedValues({
                                        ...editedValues,
                                        shippedDate: isoDate,
                                    });
                                }}
                            />

                            <td>
                                <button
                                    onClick={() =>
                                        editOrder(order)

                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        update(order)
                                    }
                                >Update</button>

                                <button>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
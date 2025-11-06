const ordersHandler = {};

ordersHandler.post = (req, res) => {
    try {
        const orderData = req.body;
        console.log(orderData);
        res.status(201).json({ message: 'Order created successfully', order: orderData });
    } catch (error) {
        
    }
};

export default ordersHandler;
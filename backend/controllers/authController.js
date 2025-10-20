const jwt = require('jsonwebtoken');
exports.login = async (req, res) => {
    const mockUser = {
        id: '1',
        name: 'John Doe',
        email: 'test@example.com',
        password: '123456'
    };

    const { email, password } = req.body;
    // mock user since no database is connected
    if (email !== mockUser.email || password !== mockUser.password) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: mockUser.id }, process.env.JWT_SECRET, {
        expiresIn: '1d'
    });

    res.json({
        user: {
            id: mockUser.id,
            name: mockUser.name,
            email: mockUser.email,
        },
        token
    });
}
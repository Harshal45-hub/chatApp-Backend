
const contactsModel = require('../models/contacts.models')
const userModel = require('../models/users.models')

const addContact = async (req, res) => {

    try {

        const { identifier } = req.body

        if (!identifier) {
            return res.status(400).json({
                message: 'Enter email or name'
            })
        }

        const searchValue = identifier.trim().toLowerCase()

        // Find host using Firebase UID
        const host = await userModel.findOne({
            fid: req.user.uid
        })

        if (!host) {
            return res.status(404).json({
                message: 'Host user not found'
            })
        }

        // Find contact using email or username
        const contact = await userModel.findOne({
            $or: [
                { email: searchValue },
                { name: searchValue }
            ]
        })

        if (!contact) {
            return res.status(404).json({
                message: 'This contact does not exist'
            })
        }

        // Prevent adding yourself
        if (host._id.equals(contact._id)) {
            return res.status(400).json({
                message: 'You cannot add yourself'
            })
        }

        // Find existing contacts document
        let contacts = await contactsModel.findOne({
            host: host._id
        })

        if (!contacts) {

            contacts = await contactsModel.create({
                host: host._id,
                contacts: [contact._id]
            })

        } else {

            const alreadyExists = contacts.contacts.some(
                id => id.equals(contact._id)
            )

            if (alreadyExists) {
                return res.status(409).json({
                    message: 'Contact already exists'
                })
            }

            contacts.contacts.push(contact._id)

            await contacts.save()
        }

        return res.status(200).json({
            message: 'Contact added successfully',
            contacts
        })

    } catch (error) {

        console.log(error)

        return res.status(500).json({
            message: error.message
        })
    }

}

const removeContact = async (req, res) => {

    try {

        const { identifier } = req.body;

        if (!identifier || typeof identifier !== 'string') {
            return res.status(400).json({
                message: 'Enter email or name'
            });
        }

        const searchValue = identifier.trim().toLowerCase();

        const host = userModel.findOne({
            fid: req.user.uid
        })

        if (!host) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        let contacts = await contactsModel.findOne({
            host: req.user._id
        });

        if (!contacts) {
            return res.status(404).json({
                message: 'Contact list not found'
            });
        }

        if (contacts.contacts.length === 0) {
            return res.status(400).json({
                message: 'No contacts to remove'
            });
        }

        const isContactExists = contacts.contacts.includes(searchValue);

        if (!isContactExists) {
            return res.status(404).json({
                message: `${searchValue} does not exist in your list`
            });
        }

        contacts.contacts = contacts.contacts.filter(
            (val) => val !== searchValue
        );

        await contacts.save();

        return res.status(200).json({
            message: `${searchValue} removed successfully`
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: error.message
        });
    }
};


const getContacts = async (req, res) => {

    try {

        // Find MongoDB user using Firebase UID
        const host = await userModel.findOne({
            fid: req.user.uid
        });


        if (!host) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        // Find contact list using MongoDB ObjectId
        const contactList = await contactsModel
            .findOne({
                host: host._id
            })
            .populate('contacts', 'name email');

        if (!contactList) {
            return res.status(200).json({
                message: 'No contacts found',
                contacts: []
            });
        }

        return res.status(200).json({
            message: 'Contacts fetched successfully',
            contacts: contactList.contacts
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            message: error.message
        });
    }
};



module.exports = { addContact, removeContact, getContacts }





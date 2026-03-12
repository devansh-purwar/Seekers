const { roomSchema, userProfileSchema } = require('../schemas');

describe('roomSchema', () => {
    const validRoom = {
        room: {
            rent: 500,
            deposit: 200,
            description: 'Nice room',
            address: '123 Main St',
            neighbourhood: 'Downtown',
            ageMin: 18,
            ageMax: 35,
            slogan: 'Great place',
            minStay: '3',
            mateMale: '1',
            mateFemale: '1',
            city: 'Delhi',
            bed: 'Single',
            ensuite: 'Yes',
            bills: 'Yes',
            livingAs: 'Single',
            status: 'Student',
            gender: 'Male',
            dateStart: '2024-01-01',
            dateEnd: '2024-12-31',
        },
    };

    it('validates a correct room object', () => {
        const { error } = roomSchema.validate(validRoom);
        expect(error).toBeUndefined();
    });

    it('rejects when rent is missing', () => {
        const invalid = { room: { ...validRoom.room } };
        delete invalid.room.rent;
        const { error } = roomSchema.validate(invalid);
        expect(error).toBeDefined();
    });

    it('rejects when rent is negative', () => {
        const invalid = { room: { ...validRoom.room, rent: -100 } };
        const { error } = roomSchema.validate(invalid);
        expect(error).toBeDefined();
    });

    it('rejects when description contains HTML', () => {
        const invalid = { room: { ...validRoom.room, description: '<script>alert("xss")</script>' } };
        const { error } = roomSchema.validate(invalid);
        expect(error).toBeDefined();
    });

    it('rejects when room object is missing entirely', () => {
        const { error } = roomSchema.validate({});
        expect(error).toBeDefined();
    });

    it('allows deleteImages array', () => {
        const withDelete = { ...validRoom, deleteImages: ['img1.jpg', 'img2.jpg'] };
        const { error } = roomSchema.validate(withDelete);
        expect(error).toBeUndefined();
    });
});

describe('userProfileSchema', () => {
    const validProfile = {
        roommate: {
            name: 'John Doe',
            city: 'Delhi',
            dob: '1995-06-15',
            gender: 'Male',
            status: 'Student',
            livingAs: 'Single',
            budget: '500',
            idealMoveDate: '2024-03-01',
            lookingForRooms: 'Yes',
            lookingTeamUP: 'No',
            profilePrivacy: 'Visible',
            bio: 'I am a student looking for a room',
        },
    };

    it('validates a correct profile object', () => {
        const { error } = userProfileSchema.validate(validProfile);
        expect(error).toBeUndefined();
    });

    it('rejects when name is missing', () => {
        const invalid = { roommate: { ...validProfile.roommate } };
        delete invalid.roommate.name;
        const { error } = userProfileSchema.validate(invalid);
        expect(error).toBeDefined();
    });

    it('rejects when bio contains HTML', () => {
        const invalid = { roommate: { ...validProfile.roommate, bio: '<img src=x onerror=alert(1)>' } };
        const { error } = userProfileSchema.validate(invalid);
        expect(error).toBeDefined();
    });

    it('rejects when roommate object is missing', () => {
        const { error } = userProfileSchema.validate({});
        expect(error).toBeDefined();
    });

    it('rejects when city is empty', () => {
        const invalid = { roommate: { ...validProfile.roommate, city: '' } };
        const { error } = userProfileSchema.validate(invalid);
        expect(error).toBeDefined();
    });
});

const ExpressError = require('../utils/ExpressError');

describe('ExpressError', () => {
    it('creates an error with message and status code', () => {
        const err = new ExpressError('Not Found', 404);
        expect(err.message).toBe('Not Found');
        expect(err.statusCode).toBe(404);
        expect(err instanceof Error).toBe(true);
    });

    it('defaults to Error prototype chain', () => {
        const err = new ExpressError('Server Error', 500);
        expect(err.stack).toBeDefined();
    });
});

const catchAsync = require('../utils/catchAsync');

describe('catchAsync', () => {
    it('calls next with error when async function rejects', async () => {
        const error = new Error('test error');
        const fn = catchAsync(async () => {
            throw error;
        });

        const next = jest.fn();
        await fn({}, {}, next);
        expect(next).toHaveBeenCalledWith(error);
    });

    it('does not call next when async function resolves', async () => {
        const fn = catchAsync(async (req, res) => {
            return 'ok';
        });

        const next = jest.fn();
        await fn({}, {}, next);
        expect(next).not.toHaveBeenCalled();
    });
});

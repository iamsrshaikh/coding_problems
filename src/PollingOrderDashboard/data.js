export const getSummaryOfData = (orderData = []) => {
    const summaryObject = orderData.reduce((acc, order) => {
        const value = order.status?.toLowerCase();

        if (value) {
            acc[value] = (acc[value] || 0) + 1;
        }

        return acc;
    }, {});

    return {
        total: orderData.length,
        delivered: summaryObject.delivered || 0,
        inProgress:
            (summaryObject.pending || 0) +
            (summaryObject.processing || 0) +
            (summaryObject.shipped || 0),
    };
};
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import SummaryCard from "./SummaryCard";
import {
    FaTruckMoving,
    FaShoppingBag,
    FaBox,
    FaPause,
    FaSpinner,
    FaPlay,
} from "react-icons/fa";
import { getOrders } from "./service";
import { getSummaryOfData } from "./data";

import styles from "./OrderDashboard.module.css";

const PAGE_SIZE = 10;

const OrderDashboard = () => {
    const [orderData, setOrderData] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isPolling, setIsPolling] = useState(true);
    const [error, setError] = useState("");
    const [lastRefreshed, setLastRefreshed] = useState(null);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isTabVisible, setIsTabVisible] = useState(() => !document.hidden);
    const [totalOrders, setTotalOrders] = useState(0);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    const controllerRef = useRef(null);
    const loadedCountRef = useRef(0);
    const hasMoreData = orderData.length < totalOrders;

    const summary = useMemo(() => getSummaryOfData(orderData), [orderData]);

    const handlePausePolling = () => {
        setIsPolling((prev) => !prev);
    };

    const getAllOrders = useCallback(async () => {
        if (controllerRef.current) return;

        const controller = new AbortController();

        controllerRef.current = controller;
        setIsRefreshing(true);

        try {
            const limit = Math.max(
                PAGE_SIZE,
                loadedCountRef.current
            );

            const data = await getOrders(
                0,
                limit,
                controller.signal
            );

            if (controller.signal.aborted) return;

            setOrderData(data.orders);

            loadedCountRef.current = data.orders.length;

            setTotalOrders(data.total);
            setLastRefreshed(new Date());
            setError("");

        } catch (error) {
            if (!controller.signal.aborted) {
                setError(
                    error.message || "Failed to fetch orders"
                );
            }
        } finally {
            if (controllerRef.current === controller) {
                controllerRef.current = null;

                setIsLoading(false);
                setIsRefreshing(false);
            }
        }
    }, []);

    const loadNextData = async () => {
        if (!hasMoreData) return;
        if (controllerRef.current) return;

        const controller = new AbortController();

        controllerRef.current = controller;
        setIsLoadingMore(true);

        try {
            const skip = loadedCountRef.current;

            const data = await getOrders(
                skip,
                PAGE_SIZE,
                controller.signal
            );

            if (controller.signal.aborted) return;

            setOrderData((prev) => [
                ...prev,
                ...data.orders
            ]);

            loadedCountRef.current += data.orders.length;

            setTotalOrders(data.total);
            setError("");

        } catch (error) {
            if (!controller.signal.aborted) {
                setError(
                    error.message || "Failed to load more orders"
                );
            }
        } finally {
            if (controllerRef.current === controller) {
                controllerRef.current = null;

                setIsLoadingMore(false);
            }
        }
    };

    const handleScroll = (e) => {
        if (!hasMoreData || controllerRef.current) return;

        const {
            scrollTop,
            clientHeight,
            scrollHeight,
        } = e.currentTarget;

        const isNearBottom =
            scrollTop + clientHeight >= scrollHeight - 20;

        if (isNearBottom) {
            loadNextData();
        }
    };

    useEffect(() => {
        getAllOrders();

        return () => {
            controllerRef.current?.abort();
            controllerRef.current = null;
        };
    }, [getAllOrders]);

    useEffect(() => {
        if (!isPolling || !isTabVisible) return;

        const timer = setInterval(() => {
            getAllOrders();
        }, 5000);

        return () => {
            clearInterval(timer);
        };
    }, [isPolling, getAllOrders, isTabVisible]);

    useEffect(() => {
        const handleVisibilityChange = () => {
            setIsTabVisible(!document.hidden);
        };

        document.addEventListener(
            "visibilitychange",
            handleVisibilityChange
        );

        return () => {
            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );
        };
    }, []);

    return (
        <div className={styles.orderContainer}>
            {isLoading ? (
                <div className={styles.loaderContainer}> Loading ......!</div>
            ) : (
                <>
                    <div className={styles.header}>
                        <div className={styles.heading}>
                            <h2>Order Dashboard</h2>

                            <h4>Monitor and track live orders</h4>
                        </div>

                        <div
                            className={`${styles.badge} ${!isPolling ? styles.pausedBadge : ""
                                }`}
                        >
                            {isPolling ? "Live polling" : "Polling paused"}
                        </div>
                    </div>

                    <div className={styles.summaryContainer}>
                        <SummaryCard
                            icon={<FaShoppingBag />}
                            heading="Total Orders"
                            count={summary?.total}
                        />
                        <SummaryCard
                            icon={<FaBox />}
                            heading="Delivered"
                            count={summary?.delivered}
                        />
                        <SummaryCard
                            icon={<FaTruckMoving />}
                            heading="In Progress"
                            count={summary?.inProgress}
                        />
                    </div>

                    <div className={styles.action}>
                        <button onClick={handlePausePolling}>
                            {isPolling ? (
                                <>
                                    <FaPause /> Pause{" "}
                                </>
                            ) : (
                                <>
                                    {" "}
                                    <FaPlay /> Resume
                                </>
                            )}
                        </button>
                        <button
                            onClick={getAllOrders}
                            disabled={isRefreshing || isLoadingMore}
                        >
                            <FaSpinner
                                className={isRefreshing ? styles.spinning : ""}
                            />

                            {isRefreshing ? "Refreshing..." : "Refresh Now"}
                        </button>
                    </div>

                    <div className={styles.metaData}>
                        <span>
                            {" "}
                            Last refreshed:
                            {lastRefreshed ? lastRefreshed.toLocaleTimeString() : "Never"}
                        </span>
                        <span>{isPolling ? "Refresh every 5 sec" : "Polling paused"}</span>
                    </div>

                    {error && (
                        <div className={styles.error} role="alert">
                            {error}
                        </div>
                    )}

                    <div className={styles.tableContainer} onScroll={handleScroll}>
                        <table className="styled-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orderData?.map((order) => (
                                    <tr key={order.id}>
                                        <td>{order.id}</td>
                                        <td>{order.userId}</td>
                                        <td>{order.amount}</td>
                                        <td>
                                            {" "}
                                            <span
                                                className={styles.orderStatus}
                                                data-status={order?.status?.toLowerCase()}
                                            >
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {isLoadingMore && (
                            <div className={styles.paginationLoader}>
                                <FaSpinner className={styles.spinning} />
                                Loading more orders...
                            </div>
                        )}

                        {!hasMoreData && orderData.length > 0 && (
                            <div className={styles.endMessage}>
                                All orders loaded
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default OrderDashboard;

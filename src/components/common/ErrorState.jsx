export const ErrorState = ({ message, refetch }) => {
    return (
        <div>
            <div className="flex justify-center items-center h-dvh">
                <div className="flex flex-col items-center">
                    <p className="mb-6">{message}</p>
                    <div>
                        <button
                            onClick={refetch}
                            className="bg-blue-600 px-3 text-white text-sm py-1 rounded-full"
                        >
                            Refetch
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

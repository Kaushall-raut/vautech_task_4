export const Result=({ prediction })=> {
  return (
    <div className="mt-6 text-center">
      {prediction === 1 ? (
        <div className="bg-green-100 text-green-700 p-4 rounded-lg font-semibold">
          User is likely to purchase ✅
        </div>
      ) : (
        <div className="bg-red-100 text-red-700 p-4 rounded-lg font-semibold">
          User is not likely to purchase ❌
        </div>
      )}
    </div>
  );
}

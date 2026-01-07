import { motion } from "framer-motion";

const successIconStyle: React.CSSProperties = {
  marginLeft: "auto",
  marginRight: "auto",
  marginBottom: "1.5rem",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  width: "4rem",
  height: "4rem",

  borderRadius: "9999px",

  backgroundColor: "#22c55e",

  fontSize: "1.875rem",
  lineHeight: "2.25rem",

  fontWeight: 700,
  color: "#ffffff",
};

const cardStyle: React.CSSProperties = {
  width: "100%", // w-full
  maxWidth: "28rem", // max-w-md

  borderRadius: "1rem", // rounded-2xl

  backgroundColor: "#ffffff", // bg-white

  padding: "2rem", // p-8

  textAlign: "center", // text-center

  boxShadow:
    "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)", // shadow-xl
};

const SuccessPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        // className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl"
        style={cardStyle}
      >
        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.25, type: "spring", stiffness: 200 }}
          // className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-3xl font-bold text-white"
          style={successIconStyle}
        >
          ✓
        </motion.div>

        {/* Content */}
        <h1 className="mb-2 text-2xl font-semibold text-slate-900">Success!</h1>

        <p className="mb-6 text-slate-600">
          Your request has been submitted successfully.
        </p>

        {/* Action */}
        <button
          onClick={() => (window.location.href = "/")}
          className="w-full rounded-lg bg-purple-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-purple-800 focus:outline-none focus:ring-2 focus:ring-purple-900 focus:ring-offset-2"
        >
          Go back home
        </button>
      </motion.div>
    </div>
  );
};

export default SuccessPage;

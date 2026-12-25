import { useMemo, useState ,useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  FileText,
  Users,
  Settings,
  Plus,
  Bell,
  IndianRupee,
  TrendingUp,
  Clock,
  Download,
  Menu,
  Trash2,
  ArrowLeft,
  X,
  Search,
  RefreshCw,
} from "lucide-react";

/* =====================================================
   REUSABLE COMPONENTS
===================================================== */

function Input({
  label,
  value,
  onChange,
  placeholder = "",
  type = "text",
  ...props
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>

      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        {...props}
      />
    </label>
  );
}

function Select({ label, value, onChange, children }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500"
      >
        <option value="">Select {label}</option>
        {children}
      </select>
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  placeholder = "",
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </span>

      <textarea
        rows={3}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </label>
  );
}

function Section({ title, description, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7"
    >
      <div className="mb-6">
        <h3 className="text-lg font-bold text-slate-900">
          {title}
        </h3>

        {description && (
          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        )}
      </div>

      {children}
    </motion.section>
  );
}

function StatCard({ title, value, note, icon, color }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.015 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>

        <div className={`rounded-xl p-3 ${styles[color]}`}>
          {icon}
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-bold text-slate-900">
        {value}
      </h3>

      <p className="mt-1 text-xs text-slate-400">
        {note}
      </p>
    </motion.div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-slate-500">{label}</span>

      <span className="font-semibold tabular-nums">
        ₹{money(value)}
      </span>
    </div>
  );
}

/* =====================================================
   HELPERS
===================================================== */

function money(value) {
  return Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

const INDIAN_STATES = [
  { name: "JAMMU AND KASHMIR", code: "01" },
  { name: "HIMACHAL PRADESH", code: "02" },
  { name: "PUNJAB", code: "03" },
  { name: "CHANDIGARH", code: "04" },
  { name: "UTTARAKHAND", code: "05" },
  { name: "HARYANA", code: "06" },
  { name: "DELHI", code: "07" },
  { name: "RAJASTHAN", code: "08" },
  { name: "UTTAR PRADESH", code: "09" },
  { name: "BIHAR", code: "10" },
  { name: "SIKKIM", code: "11" },
  { name: "ARUNACHAL PRADESH", code: "12" },
  { name: "NAGALAND", code: "13" },
  { name: "MANIPUR", code: "14" },
  { name: "MIZORAM", code: "15" },
  { name: "TRIPURA", code: "16" },
  { name: "MEGHALAYA", code: "17" },
  { name: "ASSAM", code: "18" },
  { name: "WEST BENGAL", code: "19" },
  { name: "JHARKHAND", code: "20" },
  { name: "ODISHA", code: "21" },
  { name: "CHHATTISGARH", code: "22" },
  { name: "MADHYA PRADESH", code: "23" },
  { name: "GUJARAT", code: "24" },
  { name: "DAMAN AND DIU", code: "25" },
  { name: "DADRA AND NAGAR HAVELI", code: "26" },
  { name: "MAHARASHTRA", code: "27" },
  { name: "ANDHRA PRADESH (OLD)", code: "28" },
  { name: "KARNATAKA", code: "29" },
  { name: "GOA", code: "30" },
  { name: "LAKSHADWEEP", code: "31" },
  { name: "KERALA", code: "32" },
  { name: "TAMIL NADU", code: "33" },
  { name: "PUDUCHERRY", code: "34" },
  { name: "ANDAMAN AND NICOBAR ISLANDS", code: "35" },
  { name: "TELANGANA", code: "36" },
  { name: "ANDHRA PRADESH", code: "37" },
  { name: "LADAKH", code: "38" },
  { name: "OTHER TERRITORY", code: "97" },
  { name: "CENTRE JURISDICTION", code: "99" },
];

const emptyItem = () => ({
  description: "",
  hsn: "",
  qty: "",
  unit: "",
  rate: "",
  discount: "",
  gst: "",
});

const initialForm = {
  supplier: {
    tagline: "",
    name: "TANUSRI ENTERPRISE",
    address: "DURGACHAK, HALDIA,EAST MIDNAPORE,Pincode-721602",
    phone: "9836548737",
    udyam: "NONE",
    gstin: "19BBYPP2239N1ZM",
    state: "WEST BENGAL",
    stateCode: "19",
    email: "tanusri.entr@gmail.com",
  },

   buyer: {
    name: "",
    address: "",
    phone: "",
    gstin: "",
    state: "",
    stateCode: "",
    placeOfSupply: "",
  },


  consignee: {
    name: "",
    address: "",
    phone: "",
    gstin: "",
    state: "",
    stateCode: "",
  },

 
  invoice: {
    number: "",
    date: "",
    deliveryNote: "",
    payment: "",
    reference: "",
    otherReferences: "",
    orderNo: "",
    orderDate: "",
    dispatchNo: "",
    deliveryDate: "",
    transport: "",
    destination: "",
    terms: "",
  },

  items: [emptyItem()],
  charges: [],

  balance: {
    previous: "",
    previousType: "",
  },

  bank: {
    holder: "TANUSRI ENTERPRISE",
    name: "CANARA BANK",
    account: "95891010001726",
    branchIfsc: "CNRB0019589",
  },

  declaration: "We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct. Our responsibility ceases  after goods delivered from our premises. Goods once sold cannot be taken back or exchanged.",

  prepared: "",
  verified: "",
  authorised: "TANUSRI ENTERPRISE",
};

/* =====================================================
   MAIN APP
===================================================== */

export default function App() {
  const [showInvoiceForm, setShowInvoiceForm] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [editingInvoiceId, setEditingInvoiceId] = useState(null);
  const [editLoadingId, setEditLoadingId] = useState(null);
  const [message, setMessage] = useState("");

  // Database-backed dashboard and invoice history
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const [invoices, setInvoices] = useState([]);
  const [stats, setStats] = useState({
    totalSales: 0,
    totalInvoices: 0,
    pendingAmount: 0,
    paidAmount: 0,
  });
  const [search, setSearch] = useState("");
  const [dashboardLoading, setDashboardLoading] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
const [invoiceToDelete, setInvoiceToDelete] = useState(null);


  // CUSTOMER MANAGEMENT STATES
  const [activePage, setActivePage] = useState("dashboard");
  // Exactly one sidebar item is highlighted at a time.
  const [activeNav, setActiveNav] = useState("dashboard");
  const [customers, setCustomers] = useState([]);
  const [customerSearch, setCustomerSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerDetails, setCustomerDetails] = useState(null);
  const [customerLoading, setCustomerLoading] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);
  const [deletingCustomerId, setDeletingCustomerId] = useState(null);
  const [customerForm, setCustomerForm] = useState({
    buyer: { name: "", address: "", phone: "", gstin: "", state: "", stateCode: "", placeOfSupply: "" },
    consignee: { name: "", address: "", phone: "", gstin: "", state: "", stateCode: "" },
    sameAsBuyer: true,
  });
  const [customerSaving, setCustomerSaving] = useState(false);
  const [editingCustomerId, setEditingCustomerId] = useState(null);

  // PAYMENT FORM
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentDate, setPaymentDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [paymentNote, setPaymentNote] = useState("");
  const [paymentSaving, setPaymentSaving] = useState(false);


  // Automatically scroll to the next form step
useEffect(() => {
  if (showInvoiceForm) {
    document.getElementById("step-content")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}, [activeStep, showInvoiceForm]);
  const steps = [
    "Supplier",
    "Buyer",
    "Invoice",
    "Products",
    "Bank & Other",
  ];

  /* =====================================================
     STATE CHECK
  ===================================================== */

  const supplierStateCode = String(
    form.supplier.stateCode || ""
  ).trim();

  const buyerStateCode = String(
    form.buyer.stateCode || ""
  ).trim();

  const supplierState = String(
    form.supplier.state || ""
  ).trim().toLowerCase();

  const buyerState = String(
    form.buyer.state || ""
  ).trim().toLowerCase();

  // GST type is based on supplier and buyer state codes.
  const sameState = !buyerStateCode || supplierStateCode === buyerStateCode;

  /* =====================================================
     PRODUCT-WISE GST CALCULATION
  ===================================================== */

  const calculations = useMemo(() => {
    const itemDetails = form.items.map((item) => {
      const qty = Math.max(0, Number(item.qty) || 0);
      const rate = Math.max(0, Number(item.rate) || 0);

      const discountPercent = Math.min(
        100,
        Math.max(0, Number(item.discount) || 0)
      );

      const gst = Math.min(
        100,
        Math.max(0, Number(item.gst) || 0)
      );

      const gross = qty * rate;

      const discountAmount =
        gross * discountPercent / 100;

      const taxable = gross - discountAmount;

      const tax = taxable * gst / 100;

      return {
        ...item,
        gross,
        discountAmount,
        taxable,
        tax,
        cgst: sameState ? tax / 2 : 0,
        sgst: sameState ? tax / 2 : 0,
        igst: sameState ? 0 : tax,
        total: taxable + tax,
      };
    });

    /* ADDITIONAL CHARGES */

    const chargeDetails = form.charges.map((charge) => {
      const taxable = Math.max(
        0,
        Number(charge.amount) || 0
      );

      const gst = Math.min(
        100,
        Math.max(0, Number(charge.gst) || 0)
      );

      const tax = taxable * gst / 100;

      return {
        ...charge,
        taxable,
        tax,
        cgst: sameState ? tax / 2 : 0,
        sgst: sameState ? tax / 2 : 0,
        igst: sameState ? 0 : tax,
        total: taxable + tax,
      };
    });

    const allRows = [
      ...itemDetails,
      ...chargeDetails,
    ];

    const taxableTotal = allRows.reduce(
      (sum, row) => sum + row.taxable,
      0
    );

    const cgst = allRows.reduce(
      (sum, row) => sum + row.cgst,
      0
    );

    const sgst = allRows.reduce(
      (sum, row) => sum + row.sgst,
      0
    );

    const igst = allRows.reduce((sum, row) => sum + row.igst, 0);
    const totalTax = cgst + sgst + igst;

    const grandTotal = taxableTotal + totalTax;

    const roundedTotal = Math.round(grandTotal);

    const roundOff = roundedTotal - grandTotal;

    const previous = Math.max(
      0,
      Number(form.balance.previous) || 0
    );

    const balance =
      form.balance.previousType === "Cr"
        ? roundedTotal - previous
        : roundedTotal + previous;

    /* HSN + GST RATE WISE SUMMARY */

    const taxGroups = {};

    allRows.forEach((row) => {
      const key = `${row.hsn}_${Number(row.gst || 0)}`;

      if (!taxGroups[key]) {
        taxGroups[key] = {
          hsn: row.hsn,
          gst: Number(row.gst || 0),
          taxable: 0,
          cgst: 0,
          sgst: 0,
          igst: 0,
          tax: 0,
        };
      }

      taxGroups[key].taxable += row.taxable;
      taxGroups[key].cgst += row.cgst;
      taxGroups[key].sgst += row.sgst;
      taxGroups[key].igst += row.igst;
      taxGroups[key].tax += row.tax;
    });

    return {
      itemDetails,
      chargeDetails,
      allRows,
      taxGroups: Object.values(taxGroups),
      taxableTotal,
      cgst,
      sgst,
      igst,
      totalTax,
      grandTotal: roundedTotal,
      roundOff,
      balance,
    };
  }, [form, sameState]);

  /* =====================================================
     UPDATE FUNCTIONS
  ===================================================== */

  const updateSection = (section, field, value) => {
    setForm((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const updateItem = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === index
          ? { ...item, [field]: value }
          : item
      ),
    }));
  };

  const addItem = () => {
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, emptyItem()],
    }));
  };

  const removeItem = (index) => {
    setForm((prev) => ({
      ...prev,
      items:
        prev.items.length === 1
          ? [emptyItem()]
          : prev.items.filter((_, i) => i !== index),
    }));
  };

  const addCharge = () => {
    setForm((prev) => ({
      ...prev,
      charges: [
        ...prev.charges,
        {
          name: "",
          hsn: "",
          amount: "",
          gst: "",
        },
      ],
    }));
  };

  const updateCharge = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      charges: prev.charges.map((charge, i) =>
        i === index
          ? { ...charge, [field]: value }
          : charge
      ),
    }));
  };

  const removeCharge = (index) => {
    setForm((prev) => ({
      ...prev,
      charges: prev.charges.filter(
        (_, i) => i !== index
      ),
    }));
  };

  /* =====================================================
     DATABASE: DASHBOARD + INVOICE HISTORY
  ===================================================== */

  const fetchDashboardData = async (searchText = search) => {
    try {
      setDashboardLoading(true);

      const [statsResponse, invoicesResponse] = await Promise.all([
        fetch(`${API_URL}/dashboard/stats`),
        fetch(`${API_URL}/invoices?limit=50&search=${encodeURIComponent(searchText)}`),
      ]);

      if (!statsResponse.ok) throw new Error("Could not load dashboard statistics.");
      if (!invoicesResponse.ok) throw new Error("Could not load invoice history.");

      const statsResult = await statsResponse.json();
      const invoicesResult = await invoicesResponse.json();

      setStats(statsResult.stats || statsResult);
      setInvoices(invoicesResult.invoices || invoicesResult || []);
    } catch (error) {
      console.error("Dashboard fetch error:", error);
      setMessage(error.message || "Unable to load saved invoices.");
    } finally {
      setDashboardLoading(false);
    }
  };


// LOAD CUSTOMER LIST
const fetchCustomers = async (searchText = customerSearch) => {
  try {
    setCustomerLoading(true);

    const response = await fetch(
      `${API_URL}/customers?search=${encodeURIComponent(searchText)}`
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Customers could not load.");
    }

    setCustomers(result.customers || []);
  } catch (error) {
    console.error("Customer loading error:", error);
    setMessage(error.message);
  } finally {
    setCustomerLoading(false);
  }
};


// DELETE CUSTOMER (confirmation modal is shown before this runs)
const deleteCustomer = async (customer) => {
  try {
    setDeletingCustomerId(customer.id);
    const response = await fetch(`${API_URL}/customers/${customer.id}`, {
      method: "DELETE",
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Customer delete failed.");

    setCustomers((previous) => previous.filter((item) => item.id !== customer.id));
    if (selectedCustomer?.id === customer.id) {
      setSelectedCustomer(null);
      setCustomerDetails(null);
    }
    setCustomerToDelete(null);
    setMessage("Customer deleted successfully!");
    await fetchCustomers(customerSearch);
    await fetchDashboardData("");
  } catch (error) {
    console.error("Delete customer error:", error);
    setMessage(error.message || "Unable to delete customer.");
  } finally {
    setDeletingCustomerId(null);
  }
};


// LOAD CUSTOMER FULL DETAILS
const openCustomerDetails = async (customer) => {
  try {
    setSelectedCustomer(customer);
    setCustomerDetails(null);
    setCustomerLoading(true);

    const response = await fetch(
      `${API_URL}/customers/${customer.id}`
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Customer details could not load.");
    }

    setCustomerDetails(result);
  } catch (error) {
    console.error("Customer details error:", error);
    setMessage(error.message);
  } finally {
    setCustomerLoading(false);
  }
};


const updateCustomerFormSection = (section, field, value) => {
  setCustomerForm((previous) => {
    const next = {
      ...previous,
      [section]: { ...previous[section], [field]: value },
    };
    if (section === "buyer" && previous.sameAsBuyer) {
      next.consignee = { ...next.consignee, [field]: value };
    }
    return next;
  });
};

const updateCustomerState = (section, stateCode) => {
  const selectedState = INDIAN_STATES.find((state) => state.code === stateCode);
  if (!selectedState) return;
  setCustomerForm((previous) => {
    const stateFields = { state: selectedState.name, stateCode: selectedState.code };
    const next = {
      ...previous,
      [section]: { ...previous[section], ...stateFields },
    };
    if (section === "buyer" && previous.sameAsBuyer) {
      next.consignee = { ...next.consignee, ...stateFields };
    }
    return next;
  });
};

const startAddCustomer = () => {
  setEditingCustomerId(null);
  setCustomerForm({
    buyer: { name: "", address: "", phone: "", gstin: "", state: "", stateCode: "", placeOfSupply: "" },
    consignee: { name: "", address: "", phone: "", gstin: "", state: "", stateCode: "" },
    sameAsBuyer: true,
  });
  setSelectedCustomer(null);
  setCustomerDetails(null);
  setShowInvoiceForm(false);
  setActivePage("addCustomer");
  setActiveNav("customers");
  setMessage("");
};

const startEditCustomer = (details) => {
  const customer = details?.customer;
  if (!customer) return;
  let savedConsignee = details.consignee || customer.consignee_data || null;
  if (typeof savedConsignee === "string") {
    try { savedConsignee = JSON.parse(savedConsignee); } catch { savedConsignee = null; }
  }
  const buyer = {
    name: customer.name || "",
    address: customer.address || "",
    phone: customer.phone || "",
    gstin: customer.gstin || "",
    state: customer.state || "",
    stateCode: customer.state_code || "",
    placeOfSupply: customer.state || "",
  };
  const consignee = savedConsignee && typeof savedConsignee === "object"
    ? { name: "", address: "", phone: "", gstin: "", state: "", stateCode: "", ...savedConsignee }
    : { ...buyer };
  const sameAsBuyer = ["name", "address", "phone", "gstin", "state", "stateCode"].every(
    (field) => String(buyer[field] || "") === String(consignee[field] || "")
  );
  setCustomerForm({ buyer, consignee, sameAsBuyer });
  setEditingCustomerId(customer.id);
  setActivePage("addCustomer");
  setActiveNav("customers");
  setMessage("");
};

const saveCustomerProfile = async (event) => {
  event.preventDefault();
  if (!customerForm.buyer.name.trim()) {
    setMessage("Please enter customer / buyer name.");
    return;
  }
  const consignee = customerForm.sameAsBuyer
    ? { ...customerForm.buyer }
    : { ...customerForm.consignee };
  if (!consignee.name.trim()) {
    setMessage("Please enter consignee name or select Same as Buyer.");
    return;
  }

  try {
    setCustomerSaving(true);
    const response = await fetch(
      editingCustomerId ? `${API_URL}/customers/${editingCustomerId}` : `${API_URL}/customers`,
      {
      method: editingCustomerId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ buyer: customerForm.buyer, consignee }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Customer could not be saved.");

    const wasEditing = Boolean(editingCustomerId);
    await fetchCustomers("");
    if (wasEditing && selectedCustomer) {
      const updatedCustomer = { ...selectedCustomer, ...result.customer };
      setSelectedCustomer(updatedCustomer);
      await openCustomerDetails(updatedCustomer);
    } else {
      setSelectedCustomer(null);
      setCustomerDetails(null);
      setActivePage("customers");
      setActiveNav("customers");
    }
    setEditingCustomerId(null);
    setMessage(wasEditing ? "Customer profile updated successfully." : "Customer saved successfully. Open the customer profile to create invoices.");
  } catch (error) {
    setMessage(error.message || "Customer could not be saved.");
  } finally {
    setCustomerSaving(false);
  }
};

const createInvoiceForCustomer = (customerDetailsResult) => {
  const customer = customerDetailsResult?.customer;
  if (!customer) return;
  let consignee = customerDetailsResult.consignee || customer.consignee_data || null;
  if (typeof consignee === "string") {
    try { consignee = JSON.parse(consignee); } catch { consignee = null; }
  }
  const buyer = {
    name: customer.name || "",
    address: customer.address || "",
    phone: customer.phone || "",
    gstin: customer.gstin || "",
    state: customer.state || "",
    stateCode: customer.state_code || "",
    placeOfSupply: customer.state || "",
  };
  setForm({
    ...initialForm,
    supplier: { ...initialForm.supplier },
    buyer,
    consignee: consignee && typeof consignee === "object" && Object.keys(consignee).length
      ? { ...initialForm.consignee, ...consignee }
      : { ...initialForm.consignee, ...buyer },
    invoice: { ...initialForm.invoice },
    items: [emptyItem()],
    charges: [],
    balance: { ...initialForm.balance },
    bank: { ...initialForm.bank },
  });
  setEditingInvoiceId(null);
  setShowInvoiceForm(true);
  setActiveStep(2);
  setActivePage("dashboard");
  setActiveNav("invoice");
  setMessage("");
};

// ADD CUSTOMER PAYMENT
const addCustomerPayment = async (event) => {
  event.preventDefault();

  if (!selectedCustomer || !paymentAmount || Number(paymentAmount) <= 0) {
    setMessage("Please enter a valid payment amount.");
    return;
  }

  try {
    setPaymentSaving(true);
    const response = await fetch(
      `${API_URL}/customers/${selectedCustomer.id}/payments`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(paymentAmount),
          payment_date: paymentDate,
          note: paymentNote
        })
      }
    );

    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Payment could not be saved.");

    setPaymentAmount("");
    setPaymentNote("");
    await openCustomerDetails(selectedCustomer);
    await fetchCustomers("");
    setMessage("Payment added successfully!");
  } catch (error) {
    setMessage(error.message || "Payment could not be saved.");
  } finally {
    setPaymentSaving(false);
  }
};


// LOAD CUSTOMERS WHEN CUSTOMER PAGE OPENS
useEffect(() => {
  if (activePage === "customers") {
    fetchCustomers("");
  }
}, [activePage]);


  useEffect(() => {
    fetchDashboardData("");
  }, []);

  const downloadSavedInvoice = async (invoice) => {
    try {
      setDownloadingId(invoice.id);
      const response = await fetch(`${API_URL}/invoices/${invoice.id}/pdf`);
      if (!response.ok) {
        let details = "Could not download this invoice PDF.";
        try {
          const data = await response.json();
          details = data.message || details;
        } catch { /* response may not be JSON */ }
        throw new Error(details);
      }

      const blob = await response.blob();
      const objectUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `Invoice-${invoice.invoice_number || invoice.id}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(objectUrl);
    } catch (error) {
      console.error("Saved invoice download error:", error);
      setMessage(error.message || "PDF download failed.");
    } finally {
      setDownloadingId(null);
    }
  };

  // DELETE SAVED INVOICE
const deleteSavedInvoice = async (invoice) => {
  try {
    setDeletingId(invoice.id);

    const response = await fetch(
      `${API_URL}/invoices/${invoice.id}`,
      {
        method: "DELETE",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Invoice delete failed.");
    }

    // Remove deleted invoice from the table
    setInvoices((previous) =>
      previous.filter((item) => item.id !== invoice.id)
    );

    // Refresh dashboard statistics
    await fetchDashboardData(search);

    setInvoiceToDelete(null);
    setMessage("Invoice deleted successfully!");

  } catch (error) {
    console.error("Delete invoice error:", error);
    setMessage(error.message || "Unable to delete invoice.");
  } finally {
    setDeletingId(null);
  }
};

  // LOAD A SAVED INVOICE INTO THE FORM FOR EDITING
  const editSavedInvoice = async (invoice) => {
    try {
      setEditLoadingId(invoice.id);
      const response = await fetch(`${API_URL}/invoices/${invoice.id}`);
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Invoice details could not load.");
      if (!result.invoice?.invoice_data) throw new Error("Saved invoice data is unavailable.");

      const saved = typeof result.invoice.invoice_data === "string"
        ? JSON.parse(result.invoice.invoice_data)
        : result.invoice.invoice_data;

      setForm({
        ...initialForm,
        ...saved,
        supplier: { ...initialForm.supplier, ...(saved.supplier || {}) },
        buyer: { ...initialForm.buyer, ...(saved.buyer || {}) },
        consignee: { ...initialForm.consignee, ...(saved.consignee || {}) },
        invoice: { ...initialForm.invoice, ...(saved.invoice || {}) },
        items: Array.isArray(saved.items) && saved.items.length ? saved.items : [emptyItem()],
        charges: Array.isArray(saved.charges) ? saved.charges : [],
        balance: { ...initialForm.balance, ...(saved.balance || {}) },
        bank: { ...initialForm.bank, ...(saved.bank || {}) },
      });
      setEditingInvoiceId(invoice.id);
      setActivePage("dashboard");
      setActiveNav("invoice");
      setShowInvoiceForm(true);
      setActiveStep(0);
      setMessage(`Editing invoice ${invoice.invoice_number}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      console.error("Edit invoice load error:", error);
      setMessage(error.message || "Could not open invoice for editing.");
    } finally {
      setEditLoadingId(null);
    }
  };

  /* =====================================================
     PDF GENERATION
  ===================================================== */

  const generatePDF = async () => {
    if (
      !form.invoice.number.trim() ||
      !form.buyer.name.trim()
    ) {
      setMessage(
        "Please enter invoice number and buyer name."
      );
      return;
    }

    if (
      !form.items.some((item) =>
        item.description.trim()
      )
    ) {
      setMessage("Please add at least one product.");
      return;
    }

    const invalidItem = form.items.some((item) => {
      const discount = Number(item.discount);
      const gst = Number(item.gst);
      const qty = Number(item.qty);
      const rate = Number(item.rate);

      return (
        discount < 0 ||
        discount > 100 ||
        gst < 0 ||
        gst > 100 ||
        qty < 0 ||
        rate < 0
      );
    });

    if (invalidItem) {
      setMessage(
        "Please check quantity, rate, discount and GST values."
      );
      return;
    }

    setLoading(true);
    setMessage("");
try {
  const response = await fetch(
    editingInvoiceId
      ? `${API_URL}/invoices/${editingInvoiceId}`
      : `${API_URL}/generate-pdf`,
    {
      method: editingInvoiceId ? "PUT" : "POST",
      headers: {
        "Content-Type": "application/json",
      },
     body: JSON.stringify({
  ...form,
  summary: {
    taxableAmount: calculations.taxableTotal,
    gstAmount: calculations.totalTax,
    grandTotal: calculations.grandTotal
  }
}),
    }
  );

      if (!response.ok) {
        let errorMessage = "PDF generation failed.";

        try {
          const errorData = await response.json();

          errorMessage = [
            errorData.message,
            errorData.error,
          ]
            .filter(Boolean)
            .join(": ") || errorMessage;

          console.error(
            "PDF Backend Error:",
            errorData
          );
        } catch {
          // Keep default error message.
        }

        throw new Error(errorMessage);
      }

      const blob = await response.blob();

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download =
        `Invoice-${form.invoice.number}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      setMessage(editingInvoiceId
        ? "Invoice updated successfully and revised PDF downloaded!"
        : "Invoice saved to database and PDF downloaded successfully!");
      setEditingInvoiceId(null);
      await fetchDashboardData("");
      setSearch("");
      setShowInvoiceForm(false);
      setActiveStep(0);
      setForm(initialForm);

    } catch (error) {
      console.error("PDF Generation Error:", error);

      setMessage(
        error.message || "Something went wrong."
      );

    } finally {
      setLoading(false);
    }
  };

  /* =====================================================
     FORM STEP 1 - SUPPLIER
  ===================================================== */

  const renderStep = () => {
    if (activeStep === 0) {
      return (
        <Section
          title="Supplier Details"
          description="Enter your business details."
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Business Name"
              value={form.supplier.name}
              onChange={(v) =>
                updateSection("supplier", "name", v)
              }
            />

            <Input
              label="Tagline"
              value={form.supplier.tagline}
              onChange={(v) =>
                updateSection("supplier", "tagline", v)
              }
            />

            <Input
              label="Phone"
              value={form.supplier.phone}
              onChange={(v) =>
                updateSection("supplier", "phone", v)
              }
            />

            <Input
              label="Email"
              type="email"
              value={form.supplier.email}
              onChange={(v) =>
                updateSection("supplier", "email", v)
              }
            />

            <Input
              label="GSTIN"
              value={form.supplier.gstin}
              onChange={(v) =>
                updateSection("supplier", "gstin", v)
              }
            />

            <Input
              label="Udyam Number"
              value={form.supplier.udyam}
              onChange={(v) =>
                updateSection("supplier", "udyam", v)
              }
            />

            <Select
              label="State"
              value={form.supplier.stateCode}
              onChange={(code) => {
                const selected = INDIAN_STATES.find((state) => state.code === code);
                if (selected) {
                  updateSection("supplier", "state", selected.name);
                  updateSection("supplier", "stateCode", selected.code);
                }
              }}
            >
              {INDIAN_STATES.map((state) => (
                <option key={state.code} value={state.code}>
                  {state.name} ({state.code})
                </option>
              ))}
            </Select>
          </div>

          <div className="mt-5">
            <TextArea
              label="Business Address"
              value={form.supplier.address}
              onChange={(v) =>
                updateSection("supplier", "address", v)
              }
            />
          </div>
        </Section>
      );
    }

    /* =====================================================
       FORM STEP 2 - BUYER
    ===================================================== */

    if (activeStep === 1) {
      return (
        <>
          <Section title="Buyer Details">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Input
                label="Buyer Name"
                value={form.buyer.name}
                onChange={(v) =>
                  updateSection("buyer", "name", v)
                }
              />

              <Input
                label="Phone"
                value={form.buyer.phone}
                onChange={(v) =>
                  updateSection("buyer", "phone", v)
                }
              />

              <Input
                label="GSTIN"
                value={form.buyer.gstin}
                onChange={(v) =>
                  updateSection("buyer", "gstin", v)
                }
              />

              <Select
                label="State"
                value={form.buyer.stateCode}
                onChange={(code) => {
                  const selected = INDIAN_STATES.find((state) => state.code === code);
                  if (selected) {
                    updateSection("buyer", "state", selected.name);
                    updateSection("buyer", "stateCode", selected.code);
                    updateSection("buyer", "placeOfSupply", selected.name);
                  }
                }}
              >
                {INDIAN_STATES.map((state) => (
                  <option key={state.code} value={state.code}>
                    {state.name} ({state.code})
                  </option>
                ))}
              </Select>
            </div>

            <div className="mt-5">
              <TextArea
                label="Buyer Address"
                value={form.buyer.address}
                onChange={(v) =>
                  updateSection("buyer", "address", v)
                }
              />
            </div>
          </Section>

          <Section
            title="Consignee Details"
            description="Optional delivery recipient details."
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Input
                label="Consignee Name"
                value={form.consignee.name}
                onChange={(v) =>
                  updateSection("consignee", "name", v)
                }
              />

              <Input
                label="Phone"
                value={form.consignee.phone}
                onChange={(v) =>
                  updateSection("consignee", "phone", v)
                }
              />

              <Input
                label="GSTIN"
                value={form.consignee.gstin}
                onChange={(v) =>
                  updateSection("consignee", "gstin", v)
                }
              />

              <Input
                label="State"
                value={form.consignee.state}
                onChange={(v) =>
                  updateSection("consignee", "state", v)
                }
              />

              <Input
                label="State Code"
                value={form.consignee.stateCode}
                onChange={(v) =>
                  updateSection("consignee", "stateCode", v)
                }
              />
            </div>

            <div className="mt-5">
              <TextArea
                label="Consignee Address"
                value={form.consignee.address}
                onChange={(v) =>
                  updateSection("consignee", "address", v)
                }
              />
            </div>
          </Section>
        </>
      );
    }

    /* =====================================================
       FORM STEP 3 - INVOICE
    ===================================================== */

    if (activeStep === 2) {
      return (
        <Section title="Invoice Information">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Invoice Number"
              value={form.invoice.number}
              onChange={(v) =>
                updateSection("invoice", "number", v)
              }
            />

            <Input
              label="Invoice Date"
              type="date"
              value={form.invoice.date}
              onChange={(v) =>
                updateSection("invoice", "date", v)
              }
            />

            <Input
              label="Delivery Note"
              value={form.invoice.deliveryNote}
              onChange={(v) =>
                updateSection("invoice", "deliveryNote", v)
              }
            />

            <Input
              label="Payment Terms"
              value={form.invoice.payment}
              onChange={(v) =>
                updateSection("invoice", "payment", v)
              }
            />

            <Input
              label="Reference"
              value={form.invoice.reference}
              onChange={(v) =>
                updateSection("invoice", "reference", v)
              }
            />

            <Input
              label="Other References"
              value={form.invoice.otherReferences}
              onChange={(v) =>
                updateSection(
                  "invoice",
                  "otherReferences",
                  v
                )
              }
            />

            <Input
              label="Order Number"
              value={form.invoice.orderNo}
              onChange={(v) =>
                updateSection("invoice", "orderNo", v)
              }
            />

            <Input
              label="Order Date"
              type="date"
              value={form.invoice.orderDate}
              onChange={(v) =>
                updateSection("invoice", "orderDate", v)
              }
            />

            <Input
              label="Dispatch Number"
              value={form.invoice.dispatchNo}
              onChange={(v) =>
                updateSection("invoice", "dispatchNo", v)
              }
            />

            <Input
              label="Delivery Date"
              type="date"
              value={form.invoice.deliveryDate}
              onChange={(v) =>
                updateSection(
                  "invoice",
                  "deliveryDate",
                  v
                )
              }
            />

            <Input
              label="Transport"
              value={form.invoice.transport}
              onChange={(v) =>
                updateSection("invoice", "transport", v)
              }
            />

            <Input
              label="Destination"
              value={form.invoice.destination}
              onChange={(v) =>
                updateSection("invoice", "destination", v)
              }
            />
          </div>

          <div className="mt-5">
            <TextArea
              label="Terms of Delivery"
              value={form.invoice.terms}
              onChange={(v) =>
                updateSection("invoice", "terms", v)
              }
            />
          </div>
        </Section>
      );
    }

    /* =====================================================
       FORM STEP 4 - PRODUCTS
    ===================================================== */

    if (activeStep === 3) {
      return (
        <>
          <Section
            title="Product Details"
            description="Enter each product's own quantity, rate, discount and GST percentage."
          >
            <div className="space-y-5">
              {form.items.map((item, index) => {
                const calculation =
                  calculations.itemDetails[index];

                return (
                  <div
                    key={index}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h4 className="font-semibold text-slate-900">
                        Product {index + 1}
                      </h4>

                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                        title="Remove product"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <Input
                        label="Description"
                        value={item.description}
                        onChange={(v) =>
                          updateItem(
                            index,
                            "description",
                            v
                          )
                        }
                        placeholder="Product name"
                      />

                      <Input
                        label="HSN/SAC"
                        value={item.hsn}
                        onChange={(v) =>
                          updateItem(index, "hsn", v)
                        }
                        placeholder="HSN code"
                      />

                      <Input
                        label="Quantity"
                        type="number"
                        min="0"
                        step="any"
                        value={item.qty}
                        onChange={(v) =>
                          updateItem(index, "qty", v)
                        }
                      />

                      
                      <Input
                        label="Unit"
                        value={item.unit}
                        onChange={(v) =>
                          updateItem(index, "unit", v)
                        }
                        placeholder="Enter unit"
                      />


                      <Input
                        label="Rate (₹)"
                        type="number"
                        min="0"
                        step="any"
                        value={item.rate}
                        onChange={(v) =>
                          updateItem(index, "rate", v)
                        }
                      />

                      <Input
                        label="Discount (%)"
                        type="number"
                        min="0"
                        max="100"
                        step="any"
                        value={item.discount}
                        onChange={(v) =>
                          updateItem(
                            index,
                            "discount",
                            v
                          )
                        }
                      />

                      <Input
                        label="GST Rate (%)"
                        type="number"
                        min="0"
                        max="100"
                        step="any"
                        placeholder="Enter GST percentage"
                        value={item.gst}
                        onChange={(v) =>
                          updateItem(index, "gst", v)
                        }
                      />
                    </div>

                    <div className="mt-4 rounded-xl bg-slate-50 p-4">
                      <div className="space-y-2 text-sm">
                        <SummaryRow
                          label="Gross Amount"
                          value={calculation.gross}
                        />

                        <SummaryRow
                          label="Discount"
                          value={calculation.discountAmount}
                        />

                        <SummaryRow
                          label="Taxable Amount"
                          value={calculation.taxable}
                        />

                        <SummaryRow
                          label="GST Amount"
                          value={calculation.tax}
                        />

                        {sameState ? (
                          <>
                            <SummaryRow
                              label={`CGST (${Number(item.gst || 0) / 2}%)`}
                              value={calculation.cgst}
                            />
                            <SummaryRow
                              label={`SGST (${Number(item.gst || 0) / 2}%)`}
                              value={calculation.sgst}
                            />
                          </>
                        ) : (
                          <SummaryRow
                            label={`IGST (${Number(item.gst || 0)}%)`}
                            value={calculation.igst}
                          />
                        )}

                        <div className="flex justify-between border-t border-slate-200 pt-3 font-bold">
                          <span>Product Total</span>
                          <span className="text-blue-700">
                            ₹{money(calculation.total)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={addItem}
              className="mt-5 flex items-center gap-2 rounded-xl border border-blue-200 px-4 py-3 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            >
              <Plus size={18} />
              Add Product
            </button>
          </Section>

          {/* ADDITIONAL CHARGES */}

          <Section
            title="Additional Charges"
            description="Example: Packing, forwarding, freight and other charges."
          >
            {form.charges.map((charge, index) => {
              const calculation =
                calculations.chargeDetails[index];

              return (
                <div
                  key={index}
                  className="mb-4 rounded-xl border border-slate-200 p-4"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h4 className="font-semibold">
                      Additional Charge {index + 1}
                    </h4>

                    <button
                      type="button"
                      onClick={() => removeCharge(index)}
                      className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <Input
                      label="Charge Name"
                      value={charge.name}
                      onChange={(v) =>
                        updateCharge(index, "name", v)
                      }
                    />

                    <Input
                      label="HSN/SAC"
                      value={charge.hsn}
                      onChange={(v) =>
                        updateCharge(index, "hsn", v)
                      }
                    />

                    <Input
                      label="Amount (₹)"
                      type="number"
                      min="0"
                      step="any"
                      value={charge.amount}
                      onChange={(v) =>
                        updateCharge(index, "amount", v)
                      }
                    />

                    <Input
                      label="GST Rate (%)"
                      type="number"
                      min="0"
                      max="100"
                      step="any"
                      value={charge.gst}
                      onChange={(v) =>
                        updateCharge(index, "gst", v)
                      }
                    />
                  </div>

                  <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm">
                    <SummaryRow
                      label="Taxable Amount"
                      value={calculation.taxable}
                    />

                    <SummaryRow
                      label="GST Amount"
                      value={calculation.tax}
                    />

                    <div className="mt-2 flex justify-between border-t pt-2 font-bold">
                      <span>Charge Total</span>
                      <span>
                        ₹{money(calculation.total)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            <button
              type="button"
              onClick={addCharge}
              className="flex items-center gap-2 rounded-xl border border-blue-200 px-4 py-3 text-sm font-semibold text-blue-600 hover:bg-blue-50"
            >
              <Plus size={18} />
              Add Charge
            </button>
          </Section>
        </>
      );
    }

    /* =====================================================
       FORM STEP 5 - BANK & OTHER
    ===================================================== */

    return (
      <>
        <Section title="Bank Details">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Account Holder"
              value={form.bank.holder}
              onChange={(v) =>
                updateSection("bank", "holder", v)
              }
            />

            <Input
              label="Bank Name"
              value={form.bank.name}
              onChange={(v) =>
                updateSection("bank", "name", v)
              }
            />

            <Input
              label="Account Number"
              value={form.bank.account}
              onChange={(v) =>
                updateSection("bank", "account", v)
              }
            />

            <Input
              label="Branch / IFSC"
              value={form.bank.branchIfsc}
              onChange={(v) =>
                updateSection("bank", "branchIfsc", v)
              }
            />
          </div>
        </Section>

        <Section title="Previous Balance & Declaration">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Input
              label="Previous Balance (₹)"
              type="number"
              min="0"
              step="any"
              value={form.balance.previous}
              onChange={(v) =>
                updateSection("balance", "previous", v)
              }
            />

            <Select
              label="Previous Balance Type"
              value={form.balance.previousType}
              onChange={(v) =>
                updateSection(
                  "balance",
                  "previousType",
                  v
                )
              }
            >
              <option value="Dr">Debit (Dr)</option>
              <option value="Cr">Credit (Cr)</option>
            </Select>

            <Input
              label="Prepared By"
              value={form.prepared}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  prepared: v,
                }))
              }
            />

            <Input
              label="Verified By"
              value={form.verified}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  verified: v,
                }))
              }
            />

            <Input
              label="Authorised Signatory"
              value={form.authorised}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  authorised: v,
                }))
              }
            />
          </div>

          <div className="mt-5">
            <TextArea
              label="Declaration"
              value={form.declaration}
              onChange={(v) =>
                setForm((prev) => ({
                  ...prev,
                  declaration: v,
                }))
              }
            />
          </div>
        </Section>
      </>
    );
  };

  /* =====================================================
     MAIN UI
  ===================================================== */

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* DESKTOP SIDEBAR */}

      <motion.aside
        initial={{ x: -24, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="fixed left-0 top-0 z-30 hidden h-screen w-64 flex-col bg-slate-950 text-white md:flex"
      >
        <div className="border-b border-slate-800 px-6 py-6">
          <h1 className="text-2xl font-bold">
            GST<span className="text-blue-400">Pro</span>
          </h1>

          <p className="mt-1 text-xs text-slate-400">
            Invoice Management
          </p>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase text-slate-500">
            Menu
          </p>

          <button
            onClick={() => {
              setActiveNav("dashboard");
              setShowInvoiceForm(false);
              setActivePage("dashboard");
              setSelectedCustomer(null);
              setCustomerDetails(null);
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm ${
              activeNav === "dashboard"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            onClick={() => {
              setActiveNav("invoice");
              setShowInvoiceForm(true);
              setActiveStep(0);
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm ${
              activeNav === "invoice"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <FileText size={19} />
            Create Invoice
          </button>

         
<button
  onClick={() => {
    setActiveNav("customers");
    setShowInvoiceForm(false);
    setActivePage("customers");
    setSelectedCustomer(null);
    setCustomerDetails(null);
    fetchCustomers("");
  }}
  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm ${
    activeNav === "customers"
      ? "bg-blue-600 text-white"
      : "text-slate-300 hover:bg-slate-800"
  }`}
>
  <Users size={19} />
  Customers
</button>


          <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-300">
            <Settings size={19} />
            Settings
          </div>
        </nav>

        <div className="border-t border-slate-800 p-5">
          <p className="text-sm font-semibold">
            Gouranga Bhunia
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Administrator
          </p>
        </div>
      </motion.aside>

      {/* MOBILE SIDEBAR */}

      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setMobileMenu(false)}
        >
          <div
            className="h-full w-72 bg-slate-950 p-5 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                GST<span className="text-blue-400">Pro</span>
              </h2>

              <button
                onClick={() => setMobileMenu(false)}
              >
                <X />
              </button>
            </div>

            <button
              onClick={() => {
                setActiveNav("dashboard");
                setShowInvoiceForm(false);
                setActivePage("dashboard");
                setSelectedCustomer(null);
                setCustomerDetails(null);
                setMobileMenu(false);
              }}
              className={`mb-2 flex w-full items-center gap-3 rounded-xl p-3 ${
                activeNav === "dashboard"
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }` }
            >
              <LayoutDashboard size={18} />
              Dashboard
            </button>

            <button
              onClick={() => {
                setActiveNav("invoice");
                setShowInvoiceForm(true);
                setActiveStep(0);
                setMobileMenu(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl p-3 ${
                activeNav === "invoice"
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }` }
            >
              <FileText size={18} />
              Create Invoice
            </button>
            <button
              onClick={() => {
                setActiveNav("customers");
                setShowInvoiceForm(false);
                setActivePage("customers");
                setSelectedCustomer(null);
                setCustomerDetails(null);
                setMobileMenu(false);
                fetchCustomers("");
              }}
              className={`mt-2 flex w-full items-center gap-3 rounded-xl p-3 ${
                activeNav === "customers"
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }` }
            >
              <Users size={18} />
              Customers
            </button>
          </div>
        </div>
      )}

      <main className="md:ml-64">

        {/* HEADER */}

        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-4 md:px-8"
        >
          <div className="flex items-center gap-3">
            <button
              className="md:hidden"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold md:text-xl">
                {showInvoiceForm
                  ? (editingInvoiceId ? "Edit Invoice" : "Create Invoice")
                  : activePage === "addCustomer"
                  ? "Add Customer"
                  : activePage === "customers"
                  ? selectedCustomer ? "Customer Details" : "Customers"
                  : "Dashboard"}
              </h2>

              <p className="hidden text-xs text-slate-500 sm:block">
                {showInvoiceForm
                  ? "Fill in your invoice information."
                  : activePage === "addCustomer"
                  ? "Save buyer and consignee details for future invoices."
                  : activePage === "customers"
                  ? "Manage buyer profiles, purchases and payments."
                  : "Manage your GST invoices."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-xl border border-slate-200 p-2">
              <Bell size={19} />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              G
            </div>
          </div>
        </motion.header>

        {/* DASHBOARD */}

        {!showInvoiceForm ? (
          activePage === "addCustomer" ? (
            <form onSubmit={saveCustomerProfile} className="space-y-6 p-4 md:p-8">
              <button type="button" onClick={() => { setEditingCustomerId(null); if (selectedCustomer) { setActivePage("customers"); setActiveNav("customers"); } else { setActivePage("dashboard"); setActiveNav("dashboard"); } setMessage(""); }} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600">
                <ArrowLeft size={18} /> {editingCustomerId ? "Back to Customer Profile" : "Back to Dashboard"}
              </button>

              <Section title="Supplier Details" description="Your business details are already saved and will be pre-filled on every invoice.">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <Input label="Business Name" value={initialForm.supplier.name} onChange={() => {}} disabled />
                  <Input label="GSTIN" value={initialForm.supplier.gstin} onChange={() => {}} disabled />
                  <Input label="Phone" value={initialForm.supplier.phone} onChange={() => {}} disabled />
                  <div className="sm:col-span-2 lg:col-span-3"><Input label="Address" value={initialForm.supplier.address} onChange={() => {}} disabled /></div>
                </div>
              </Section>

              <Section title="Buyer Details" description={editingCustomerId ? "Update this saved customer profile." : "Enter the customer information once. It will be saved in Customer Master."}>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <Input label="Customer / Buyer Name *" value={customerForm.buyer.name} onChange={(v) => updateCustomerFormSection("buyer", "name", v)} placeholder="Enter customer name" />
                  <Input label="GSTIN" value={customerForm.buyer.gstin} onChange={(v) => updateCustomerFormSection("buyer", "gstin", v.toUpperCase())} placeholder="Enter GSTIN" />
                  <Input label="Mobile Number" value={customerForm.buyer.phone} onChange={(v) => updateCustomerFormSection("buyer", "phone", v)} placeholder="Enter mobile number" />
                  <div className="sm:col-span-2"><Input label="Address" value={customerForm.buyer.address} onChange={(v) => updateCustomerFormSection("buyer", "address", v)} placeholder="Enter full address" /></div>
                  <Select label="State" value={customerForm.buyer.stateCode} onChange={(code) => updateCustomerState("buyer", code)}>
                    {INDIAN_STATES.map((state) => (
                      <option key={state.code} value={state.code}>{state.name}</option>
                    ))}
                  </Select>
                  <Input label="State Code" value={customerForm.buyer.stateCode} onChange={() => {}} readOnly className="bg-slate-50" placeholder="Auto-filled from state" />
                </div>
              </Section>

              <Section title="Consignee Details" description="Choose Same as Buyer to copy buyer details automatically, or enter a separate delivery party.">
                <label className="mb-5 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm font-semibold text-blue-800">
                  <input type="checkbox" checked={customerForm.sameAsBuyer} onChange={(e) => setCustomerForm((p) => ({ ...p, sameAsBuyer: e.target.checked, consignee: e.target.checked ? { ...p.buyer } : p.consignee }))} />
                  Same as Buyer
                </label>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <Input label="Consignee Name" value={customerForm.sameAsBuyer ? customerForm.buyer.name : customerForm.consignee.name} onChange={(v) => updateCustomerFormSection("consignee", "name", v)} placeholder="Consignee name" disabled={customerForm.sameAsBuyer} />
                  <Input label="GSTIN" value={customerForm.sameAsBuyer ? customerForm.buyer.gstin : customerForm.consignee.gstin} onChange={(v) => updateCustomerFormSection("consignee", "gstin", v)} placeholder="Consignee GSTIN" disabled={customerForm.sameAsBuyer} />
                  <Input label="Phone" value={customerForm.sameAsBuyer ? customerForm.buyer.phone : customerForm.consignee.phone} onChange={(v) => updateCustomerFormSection("consignee", "phone", v)} placeholder="Consignee phone" disabled={customerForm.sameAsBuyer} />
                  <div className="sm:col-span-2"><Input label="Address" value={customerForm.sameAsBuyer ? customerForm.buyer.address : customerForm.consignee.address} onChange={(v) => updateCustomerFormSection("consignee", "address", v)} placeholder="Consignee address" disabled={customerForm.sameAsBuyer} /></div>
                  <Select label="State" value={customerForm.sameAsBuyer ? customerForm.buyer.stateCode : customerForm.consignee.stateCode} onChange={(code) => updateCustomerState("consignee", code)}>
                    {INDIAN_STATES.map((state) => (
                      <option key={state.code} value={state.code}>{state.name}</option>
                    ))}
                  </Select>
                  <Input label="State Code" value={customerForm.sameAsBuyer ? customerForm.buyer.stateCode : customerForm.consignee.stateCode} onChange={() => {}} readOnly className="bg-slate-50" placeholder="Auto-filled from state" />
                </div>
              </Section>

              <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                <button type="button" onClick={() => { setActivePage("dashboard"); setActiveNav("dashboard"); }} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700">Cancel</button>
                <button type="submit" disabled={customerSaving} className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700 disabled:opacity-50">{customerSaving ? (editingCustomerId ? "Updating Customer..." : "Saving Customer...") : (editingCustomerId ? "Update Customer" : "Save Customer")}</button>
              </div>
              {message && <div className={`rounded-xl p-4 text-sm ${message.includes("successfully") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{message}</div>}
            </form>
          ) : activePage === "customers" ? (
            <div className="space-y-6 p-4 md:p-8">
              {selectedCustomer ? (
                <div className="space-y-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCustomer(null);
                      setCustomerDetails(null);
                      setMessage("");
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-600"
                  >
                    <ArrowLeft size={18} /> Back to Customers
                  </button>

                  {customerLoading && !customerDetails ? (
                    <div className="rounded-2xl border bg-white p-10 text-center text-slate-500">Loading customer details...</div>
                  ) : customerDetails ? (
                    <>
                      <div className="flex flex-wrap justify-end gap-3">
                        <button type="button" onClick={() => startEditCustomer(customerDetails)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700">
                          <Settings size={18} /> Edit Customer
                        </button>
                        <button type="button" onClick={() => createInvoiceForCustomer(customerDetails)} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700">
                          <Plus size={18} /> Create Invoice
                        </button>
                      </div>
                      <Section title={customerDetails.customer.name} description="Buyer profile and purchase account">
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
                          <div><p className="text-slate-500">Phone</p><p className="mt-1 font-semibold">{customerDetails.customer.phone || "-"}</p></div>
                          <div><p className="text-slate-500">GSTIN</p><p className="mt-1 font-semibold">{customerDetails.customer.gstin || "-"}</p></div>
                          <div><p className="text-slate-500">Address</p><p className="mt-1 font-semibold">{customerDetails.customer.address || "-"}</p></div>
                          <div><p className="text-slate-500">State</p><p className="mt-1 font-semibold">{customerDetails.customer.state || "-"}</p></div>
                        </div>
                      </Section>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <StatCard title="Total Purchase" value={`₹${money(customerDetails.summary.totalPurchase)}`} note={`${customerDetails.invoices.length} invoices`} icon={<IndianRupee />} color="blue" />
                        <StatCard title="Total Paid" value={`₹${money(customerDetails.summary.totalPaid)}`} note="Payments received" icon={<TrendingUp />} color="green" />
                        <StatCard title="Remaining Due" value={`₹${money(customerDetails.summary.remainingDue)}`} note="Outstanding balance" icon={<Clock />} color="orange" />
                      </div>

                      <Section title="Add Payment" description="Enter the amount received from this customer. Paid and due totals update automatically.">
                        <form onSubmit={addCustomerPayment} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                          <Input label="Payment Amount (₹)" type="number" min="0.01" step="0.01" value={paymentAmount} onChange={setPaymentAmount} placeholder="Enter amount" />
                          <Input label="Payment Date" type="date" value={paymentDate} onChange={setPaymentDate} />
                          <Input label="Note / Reference" value={paymentNote} onChange={setPaymentNote} placeholder="Cash / UPI / NEFT..." />
                          <div className="flex items-end">
                            <button type="submit" disabled={paymentSaving} className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
                              {paymentSaving ? "Saving..." : "Add Payment"}
                            </button>
                          </div>
                        </form>
                      </Section>

                      <Section title="Month-wise Purchase History" description="All invoices generated for this customer, grouped by month.">
                        {customerDetails.invoices.length === 0 ? (
                          <p className="py-8 text-center text-sm text-slate-400">No invoices found for this customer.</p>
                        ) : (
                          <div className="space-y-6">
                            {Object.entries(
                              customerDetails.invoices.reduce((groups, invoice) => {
                                const dateValue = invoice.invoice_date ? String(invoice.invoice_date).slice(0, 10) : "";
                                const monthKey = dateValue.length >= 7 ? dateValue.slice(0, 7) : "Undated";
                                (groups[monthKey] ||= []).push(invoice);
                                return groups;
                              }, {})
                            ).sort(([a], [b]) => b.localeCompare(a)).map(([month, monthInvoices]) => (
                              <div key={month}>
                                <div className="mb-3 flex items-center justify-between">
                                  <h4 className="font-bold text-slate-800">{month === "Undated" ? month : new Date(`${month}-01T00:00:00`).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}</h4>
                                  <span className="text-sm font-semibold text-slate-500">₹{money(monthInvoices.reduce((sum, inv) => sum + Number(inv.grand_total || 0), 0))}</span>
                                </div>
                                <div className="overflow-x-auto rounded-xl border border-slate-200">
                                  <table className="w-full min-w-[620px] text-left text-sm">
                                    <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                                      <tr><th className="p-3">Invoice</th><th className="p-3">Date</th><th className="p-3 text-right">Amount</th><th className="p-3 text-center">Actions</th></tr>
                                    </thead>
                                    <tbody>
                                      {monthInvoices.map(invoice => (
                                        <tr key={invoice.id} className="border-t border-slate-100">
                                          <td className="p-3 font-semibold">{invoice.invoice_number}</td>
                                          <td className="p-3">{invoice.invoice_date ? String(invoice.invoice_date).slice(0, 10) : "-"}</td>
                                          <td className="p-3 text-right font-semibold">₹{money(invoice.grand_total)}</td>
                                          <td className="p-3 text-center"><div className="flex items-center justify-center gap-2"><button type="button" onClick={() => editSavedInvoice(invoice)} disabled={editLoadingId === invoice.id} className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 disabled:opacity-50">{editLoadingId === invoice.id ? "Opening..." : "Edit"}</button><button type="button" onClick={() => downloadSavedInvoice(invoice)} disabled={downloadingId === invoice.id} className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 disabled:opacity-50"><Download size={14} />{downloadingId === invoice.id ? "Downloading..." : "Download PDF"}</button></div></td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </Section>

                      <Section title="Payment History" description="Payments manually recorded for this customer.">
                        {customerDetails.payments.length === 0 ? <p className="py-6 text-center text-sm text-slate-400">No payments recorded yet.</p> : (
                          <div className="overflow-x-auto">
                            <table className="w-full min-w-[500px] text-left text-sm">
                              <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-3">Date</th><th className="p-3">Note</th><th className="p-3 text-right">Amount</th></tr></thead>
                              <tbody>{customerDetails.payments.map(payment => <tr key={payment.id} className="border-t border-slate-100"><td className="p-3">{String(payment.payment_date).slice(0, 10)}</td><td className="p-3">{payment.note || "-"}</td><td className="p-3 text-right font-semibold text-green-700">₹{money(payment.amount)}</td></tr>)}</tbody>
                            </table>
                          </div>
                        )}
                      </Section>
                    </>
                  ) : null}
                </div>
              ) : (
                <>
                  <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div><h2 className="text-2xl font-bold text-slate-900">Customers</h2><p className="mt-1 text-sm text-slate-500">Every buyer saved from your invoices appears here automatically.</p></div>
                    <button type="button" onClick={() => fetchCustomers(customerSearch)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold hover:bg-slate-50"><RefreshCw size={16} /> Refresh</button>
                  </section>
                  <Section title="Customer Directory" description="Search by customer name, mobile number or GSTIN. Select a customer to see full details.">
                    <div className="mb-5 flex flex-col gap-3 sm:flex-row">
                      <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input value={customerSearch} onChange={e => setCustomerSearch(e.target.value)} onKeyDown={e => e.key === "Enter" && fetchCustomers(customerSearch)} placeholder="Search customer name, phone or GSTIN..." className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500" /></div>
                      <button type="button" onClick={() => fetchCustomers(customerSearch)} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Search</button>
                    </div>
                    {customerLoading ? <p className="py-10 text-center text-sm text-slate-500">Loading customers...</p> : customers.length === 0 ? <p className="py-10 text-center text-sm text-slate-400">No customers found. Generate an invoice with Buyer details to add a customer.</p> : (
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[780px] text-left text-sm">
                          <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="p-3">Customer</th><th className="p-3">Phone</th><th className="p-3 text-right">Invoices</th><th className="p-3 text-right">Purchase</th><th className="p-3 text-right">Paid</th><th className="p-3 text-right">Due</th><th className="p-3 text-right">Action</th></tr></thead>
                          <tbody>{customers.map(customer => (
                            <tr key={customer.id} onClick={() => openCustomerDetails(customer)} className="cursor-pointer border-b border-slate-100 hover:bg-blue-50">
                              <td className="p-3"><p className="font-semibold text-slate-900">{customer.name}</p><p className="text-xs text-slate-400">{customer.gstin || "No GSTIN"}</p></td>
                              <td className="p-3">{customer.phone || "-"}</td>
                              <td className="p-3 text-right">{customer.total_invoices}</td>
                              <td className="p-3 text-right font-semibold">₹{money(customer.total_purchase)}</td>
                              <td className="p-3 text-right text-green-700">₹{money(customer.total_paid)}</td>
                              <td className="p-3 text-right font-bold text-orange-700">₹{money(customer.remaining_due)}</td>
                              <td className="p-3 text-right"><button type="button" onClick={(event) => { event.stopPropagation(); setCustomerToDelete(customer); }} className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"><Trash2 size={14} /> Delete</button></td>
                            </tr>
                          ))}</tbody>
                        </table>
                      </div>
                    )}
                  </Section>
                </>
              )}
              {message && <div className={`rounded-xl p-4 text-sm ${message.includes("successfully") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>{message}</div>}
            </div>
          ) : (
          <div className="space-y-7 p-4 md:p-8">

            <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">
                  Welcome back, TANUSRI ENTERPRISE!
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Manage your business invoices from one place.
                </p>
              </div>

              <button
                onClick={startAddCustomer}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-700"
              >
                <Plus size={19} />
                Add Customer
              </button>
            </section>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Total Sales"
                value={`₹${money(stats.totalSales)}`}
                note="Total saved invoice sales"
                icon={<IndianRupee />}
                color="blue"
              />

              <StatCard
                title="Total Invoices"
                value={Number(stats.totalInvoices || 0).toLocaleString("en-IN")}
                note="Invoices saved in database"
                icon={<FileText />}
                color="purple"
              />

              <StatCard
                title="Pending Payments"
                value={`₹${money(stats.pendingAmount ?? stats.pendingPayments)}`}
                note="Amount receivable"
                icon={<Clock />}
                color="orange"
              />

              <StatCard
                title="Paid Amount"
                value={`₹${money(stats.paidAmount)}`}
                note="Payments received"
                icon={<TrendingUp />}
                color="green"
              />
            </section>

            <Section
              title="Quick Actions"
              description="Start creating and managing your invoices."
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                  onClick={() => {
                    setShowInvoiceForm(true);
                    setActiveStep(0);
                  }}
                  className="rounded-xl border border-slate-200 p-5 text-left transition hover:border-blue-300 hover:bg-blue-50"
                >
                  <FileText
                    className="mb-4 text-blue-600"
                    size={27}
                  />

                  <h4 className="font-bold">
                    New GST Invoice
                  </h4>

                  <p className="mt-2 text-sm text-slate-500">
                    Enter buyer, products, tax and payment details.
                  </p>
                </button>

                <div className="rounded-xl border border-slate-200 p-5">
                  <Download
                    className="mb-4 text-purple-600"
                    size={27}
                  />

                  <h4 className="font-bold">
                    PDF Invoices
                  </h4>

                  <p className="mt-2 text-sm text-slate-500">
                    Generated PDFs download directly to your device.
                  </p>
                </div>
              </div>
            </Section>

            <Section
              title="Saved Invoices"
              description="All invoices stored in your database. Search and download any previous bill."
            >
              <div className="mb-5 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && fetchDashboardData(search)}
                    placeholder="Search invoice number or customer name..."
                    className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => fetchDashboardData(search)}
                  disabled={dashboardLoading}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50"
                >
                  <Search size={17} /> Search
                </button>
                <button
                  type="button"
                  onClick={() => { setSearch(""); fetchDashboardData(""); }}
                  disabled={dashboardLoading}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold hover:bg-slate-50 disabled:opacity-50"
                >
                  <RefreshCw size={17} /> Refresh
                </button>
              </div>

              {dashboardLoading ? (
                <div className="py-10 text-center text-sm text-slate-500">Loading saved invoices...</div>
              ) : invoices.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-400">
                  No saved invoices found. Create your first invoice to see it here.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left text-sm">
                    <thead>
                      <tr className="border-b bg-slate-50 text-xs uppercase text-slate-500">
                        <th className="p-3">Invoice No.</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Date</th>
                        <th className="p-3 text-right">Amount</th>
                        <th className="p-3">Payment</th>
                        <th className="p-3 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invoices.map((invoice) => (
                        <tr key={invoice.id} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="p-3 font-semibold text-slate-800">{invoice.invoice_number}</td>
                          <td className="p-3">{invoice.customer_name}</td>
                          <td className="p-3">{invoice.invoice_date ? String(invoice.invoice_date).slice(0, 10) : "-"}</td>
                          <td className="p-3 text-right font-semibold">₹{money(invoice.grand_total)}</td>
                          <td className="p-3">
                            <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                              invoice.payment_status === "Paid"
                                ? "bg-green-50 text-green-700"
                                : invoice.payment_status === "Partial"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-orange-50 text-orange-700"
                            }`}>
                              {invoice.payment_status || "Pending"}
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                type="button"
                                onClick={() => editSavedInvoice(invoice)}
                                disabled={editLoadingId === invoice.id}
                                className="inline-flex items-center rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-100 disabled:opacity-50"
                              >
                                {editLoadingId === invoice.id ? "Opening..." : "Edit"}
                              </button>
                              <button
                                type="button"
                                onClick={() => downloadSavedInvoice(invoice)}
                                disabled={downloadingId === invoice.id}
                                className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50"
                              >
                                <Download size={15} />
                                {downloadingId === invoice.id ? "Downloading..." : "Download"}
                              </button>

                              <button
                                type="button"
                                onClick={() => setInvoiceToDelete(invoice)}
                                disabled={deletingId === invoice.id}
                                className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                              >
                                <Trash2 size={15} />
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Section>
          </div>
          )
        ) : (

          /* INVOICE FORM */

          <div className="space-y-6 p-4 pb-32 md:p-8 md:pb-10">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => { setShowInvoiceForm(false); setEditingInvoiceId(null); setForm(initialForm); }}
                className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
              >
                <ArrowLeft size={18} />
                Back to Dashboard
              </button>

              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {editingInvoiceId ? `Editing Invoice #${form.invoice.number}` : "GST Invoice"}
              </span>
            </div>

            {/* STEPPER */}

            <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex min-w-[540px] items-center justify-between gap-2">
                {steps.map((step, index) => (
                  <button
                    key={step}
                    onClick={() => setActiveStep(index)}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
                        activeStep === index
                          ? "bg-blue-600 text-white"
                          : activeStep > index
                          ? "bg-green-100 text-green-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {index + 1}
                    </span>

                    <span
                      className={`text-xs font-medium ${
                        activeStep === index
                          ? "text-blue-600"
                          : "text-slate-500"
                      }`}
                    >
                      {step}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>

            {/* TAX SUMMARY */}

            <Section
              title="Live GST Summary"
              description={sameState ? "CGST + SGST" : "IGST"}
            >
              <div className="space-y-3 text-sm">
                <SummaryRow
                  label="Taxable Amount"
                  value={calculations.taxableTotal}
                />

                {sameState ? (
                  <>
                    <SummaryRow label="CGST" value={calculations.cgst} />
                    <SummaryRow label="SGST" value={calculations.sgst} />
                  </>
                ) : (
                  <SummaryRow label="IGST" value={calculations.igst} />
                )}

                <SummaryRow
                  label="Total GST"
                  value={calculations.totalTax}
                />

                <SummaryRow
                  label="Round Off"
                  value={calculations.roundOff}
                />

                <div className="flex justify-between border-t border-slate-200 pt-4 text-base font-bold">
                  <span>Grand Total</span>

                  <span className="text-blue-700">
                    ₹{money(calculations.grandTotal)}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-semibold">
                  <span>Previous Balance</span>

                  <span>
                    ₹{money(form.balance.previous)}
                    {" "}
                    {form.balance.previousType}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-bold">
                  <span>Current Balance</span>

                  <span>
                    ₹{money(Math.abs(calculations.balance))}
                    {calculations.balance >= 0 ? " Dr" : " Cr"}
                  </span>
                </div>
              </div>
            </Section>

            {/* HSN GST RATE SUMMARY */}

            <Section
              title="HSN/SAC Tax Summary"
              description="Tax is grouped by HSN/SAC and GST percentage."
            >
              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] table-fixed text-sm">
                  <colgroup>
                    <col style={{ width: sameState ? "25%" : "25%" }} />
                    <col style={{ width: sameState ? "15%" : "25%" }} />
                    {sameState ? (
                      <>
                        <col style={{ width: "10%" }} />
                        <col style={{ width: "13%" }} />
                        <col style={{ width: "10%" }} />
                        <col style={{ width: "13%" }} />
                      </>
                    ) : (
                      <>
                        <col style={{ width: "25%" }} />
                        <col style={{ width: "25%" }} />
                      </>
                    )}
                    {sameState && <col style={{ width: "14%" }} />}
                  </colgroup>
                  <thead>
                    <tr className="border-b bg-slate-50 text-left text-slate-500">
                      <th className="p-3" rowSpan={2}>HSN/SAC</th>
                      <th className="p-3 text-right" rowSpan={2}>Taxable Value</th>
                      {sameState ? (
                        <>
                          <th className="p-3 text-center" colSpan={2}>CGST</th>
                          <th className="p-3 text-center" colSpan={2}>SGST/UTGST</th>
                        </>
                      ) : (
                        <th className="p-3 text-center" colSpan={2}>IGST</th>
                      )}
                      {sameState && (
                        <th className="p-3 text-right" rowSpan={2}>Total Tax Amount</th>
                      )}
                    </tr>
                    <tr className="border-b bg-slate-50 text-slate-500">
                      {sameState ? (
                        <>
                          <th className="p-2 text-right">Rate</th>
                          <th className="p-2 text-right">Amount</th>
                          <th className="p-2 text-right">Rate</th>
                          <th className="p-2 text-right">Amount</th>
                        </>
                      ) : (
                        <>
                          <th className="p-2 text-right">Rate</th>
                          <th className="p-2 text-right">Amount</th>
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {calculations.taxGroups.map((group, index) => (
                      <tr key={`${group.hsn}-${group.gst}-${index}`} className="border-b border-slate-100">
                        <td className="p-3">{group.hsn || "-"}</td>
                        <td className="p-3 text-right">₹{money(group.taxable)}</td>
                        {sameState ? (
                          <>
                            <td className="p-3 text-right">{money(group.gst / 2)}%</td>
                            <td className="p-3 text-right">₹{money(group.cgst)}</td>
                            <td className="p-3 text-right">{money(group.gst / 2)}%</td>
                            <td className="p-3 text-right">₹{money(group.sgst)}</td>
                          </>
                        ) : (
                          <>
                            <td className="p-3 text-right">{money(group.gst)}%</td>
                            <td className="p-3 text-right">₹{money(group.igst)}</td>
                          </>
                        )}
                        <td className="p-3 text-right">₹{money(group.tax)}</td>
                      </tr>
                    ))}
                    <tr className="font-bold">
                      <td className="p-3">Total</td>
                      <td className="p-3 text-right">₹{money(calculations.taxableTotal)}</td>
                      {sameState ? (
                        <>
                          <td className="p-3"></td>
                          <td className="p-3 text-right">₹{money(calculations.cgst)}</td>
                          <td className="p-3"></td>
                          <td className="p-3 text-right">₹{money(calculations.sgst)}</td>
                        </>
                      ) : (
                        <>
                          <td className="p-3"></td>
                          <td className="p-3 text-right">₹{money(calculations.igst)}</td>
                        </>
                      )}
                      {sameState && (
                        <td className="p-3 text-right">₹{money(calculations.totalTax)}</td>
                      )}
                    </tr>
                  </tbody>
                </table>
              </div>
            </Section>

            {message && (
              <div
                className={`rounded-xl p-4 text-sm ${
                  message.includes("successfully")
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {message}
              </div>
            )}

            {/* BOTTOM ACTIONS */}

            <div className="fixed bottom-0 left-0 right-0 z-20 flex items-center justify-between gap-3 border-t border-slate-200 bg-white p-3 md:static md:rounded-2xl md:border md:p-4">
              <button
                disabled={activeStep === 0}
                onClick={() => setActiveStep((s) => s - 1)}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold disabled:opacity-40"
              >
                Previous
              </button>

              {activeStep < steps.length - 1 ? (
                <button
                  onClick={() => {
                    setActiveStep((s) => s + 1);
                    setMessage("");
                  }}
                  className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Save & Continue
                </button>
              ) : (
                <button
                  disabled={loading}
                  onClick={generatePDF}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  <Download size={18} />

                  {loading
                    ? "Generating..."
                    : editingInvoiceId ? "Update Invoice & PDF" : "Download PDF"}
                </button>
              )}
            </div>
          </div>
        )}

        {/* DELETE CUSTOMER CONFIRMATION MODAL */}
        {customerToDelete && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="delete-customer-title"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600"><Trash2 size={24} /></div>
              <h2 id="delete-customer-title" className="text-xl font-bold text-slate-900">Delete Customer?</h2>
              <p className="mt-3 text-sm text-slate-600">Are you sure you want to delete <strong>{customerToDelete.name}</strong>? Its customer profile and payment history will be deleted. Existing invoices and their PDFs will be kept, but unlinked from this customer.</p>
              <div className="mt-6 flex justify-end gap-3">
                <button type="button" onClick={() => setCustomerToDelete(null)} disabled={deletingCustomerId !== null} className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50">Cancel</button>
                <button type="button" onClick={() => deleteCustomer(customerToDelete)} disabled={deletingCustomerId === customerToDelete.id} className="rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50">{deletingCustomerId === customerToDelete.id ? "Deleting..." : "Yes, Delete"}</button>
              </div>
            </motion.div>
          </div>
        )}

        {/* DELETE INVOICE CONFIRMATION MODAL */}
        {invoiceToDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="delete-invoice-title"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                <Trash2 size={24} />
              </div>

              <h2 id="delete-invoice-title" className="text-xl font-bold text-slate-900">
                Delete Invoice?
              </h2>

              <p className="mt-3 text-sm text-slate-600">
                Are you sure you want to delete invoice{" "}
                <strong>{invoiceToDelete.invoice_number}</strong>? The saved PDF will also be deleted.
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setInvoiceToDelete(null)}
                  disabled={deletingId !== null}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={() => deleteSavedInvoice(invoiceToDelete)}
                  disabled={deletingId === invoiceToDelete.id}
                  className="rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                >
                  {deletingId === invoiceToDelete.id ? "Deleting..." : "Yes, Delete"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}

import {
  ChevronDown,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Package,
  Pencil,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { PRODUCTS, formatPrice } from "../data/products";
import type { Product } from "../data/products";
import {
  type SubUser,
  addSubUser,
  deleteSubUser,
  getSubUsers,
  getSuperPassword,
  setSuperPassword,
  updateSubUser,
  validateLogin,
} from "../utils/adminAuth";
import {
  type SEOSettings,
  applySEOToDocument,
  getSEOSettings,
  saveSEOSettings,
} from "../utils/seoManager";

interface Order {
  id: string;
  customer: string;
  phone: string;
  address: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  paymentMethod: string;
  status: string;
  date: string;
}

interface AdminSession {
  role: "super" | "sub";
  name: string;
  username: string;
}

const SAMPLE_ORDERS: Order[] = [
  {
    id: "ORD-10042025",
    customer: "Rafi Ahmed",
    phone: "9876543210",
    address: "12 Balmatta Road, Mangalore - 575001",
    items: [{ name: "Ajwad Oud Royal", qty: 2, price: 2499 }],
    total: 4998,
    paymentMethod: "cod",
    status: "confirmed",
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "ORD-10042026",
    customer: "Salma Begum",
    phone: "9845678901",
    address: "45 Hampankatta, Mangalore - 575001",
    items: [
      { name: "Ajwad Rose Elixir", qty: 1, price: 1799 },
      { name: "Ajwad White Musk", qty: 1, price: 1499 },
    ],
    total: 3298,
    paymentMethod: "online",
    status: "shipped",
    date: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: "ORD-10042027",
    customer: "Yusuf Khan",
    phone: "9731234567",
    address: "8 Car Street, Udupi - 576101",
    items: [{ name: "Ajwad Saffron Oud", qty: 1, price: 2999 }],
    total: 3098,
    paymentMethod: "cod",
    status: "delivered",
    date: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
];

const STATUS_OPTIONS = [
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
];
const STATUS_COLORS: Record<string, string> = {
  pending: "oklch(0.78 0.115 80)",
  confirmed: "oklch(0.60 0.18 230)",
  shipped: "oklch(0.62 0.18 260)",
  delivered: "oklch(0.55 0.15 145)",
  cancelled: "oklch(0.55 0.18 25)",
};

function initOrders(): Order[] {
  try {
    const stored = localStorage.getItem("ajwad_orders");
    if (stored) {
      const parsed = JSON.parse(stored) as Order[];
      if (parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  localStorage.setItem("ajwad_orders", JSON.stringify(SAMPLE_ORDERS));
  return SAMPLE_ORDERS;
}

function getProductImage(id: number, fallback: string): string {
  const stored = localStorage.getItem(`ajwad_product_img_${id}`);
  return stored && stored.length > 0 ? stored : fallback;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ─── Edit Product Modal ───────────────────────────────────────────────────────

interface EditProductModalProps {
  product: Product & { active?: boolean };
  onClose: () => void;
  onSave: (updated: Product & { active?: boolean }) => void;
}

function EditProductModal({ product, onClose, onSave }: EditProductModalProps) {
  const [name, setName] = useState(product.name);
  const [description, setDescription] = useState(product.description);
  const [price, setPrice] = useState(String(product.price));
  const [stock, setStock] = useState(String(product.stock));
  const [imagePreview, setImagePreview] = useState(
    getProductImage(product.id, product.image),
  );
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const base64 = await readFileAsBase64(file);
      localStorage.setItem(`ajwad_product_img_${product.id}`, base64);
      setImagePreview(base64);
    } catch {
      toast.error("Failed to upload image");
    }
  }

  function handleSave() {
    const priceNum = Number.parseInt(price, 10);
    const stockNum = Number.parseInt(stock, 10);
    if (!name.trim()) {
      toast.error("Product name is required");
      return;
    }
    if (Number.isNaN(priceNum) || priceNum <= 0) {
      toast.error("Enter a valid price");
      return;
    }
    if (Number.isNaN(stockNum) || stockNum < 0) {
      toast.error("Enter a valid stock quantity");
      return;
    }
    onSave({
      ...product,
      name: name.trim(),
      description: description.trim(),
      price: priceNum,
      stock: stockNum,
      image: imagePreview,
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
      data-ocid="admin.edit_product.modal"
    >
      <div
        className="bg-white rounded-2xl w-full max-w-md shadow-2xl"
        style={{ border: "1px solid oklch(0.90 0.02 75)" }}
      >
        <div
          className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: "oklch(0.92 0.01 75)" }}
        >
          <h3
            className="font-display font-bold text-lg"
            style={{ color: "oklch(0.18 0.02 60)" }}
          >
            Edit Product
          </h3>
          <button
            type="button"
            onClick={onClose}
            data-ocid="admin.edit_product.close_button"
            className="p-1 rounded-lg hover:bg-stone-100"
            style={{ color: "oklch(0.55 0.03 60)" }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          {/* Image upload */}
          <div className="flex items-center gap-4">
            <div
              className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0"
              style={{ border: "1px solid oklch(0.88 0.02 75)" }}
            >
              <img
                src={imagePreview}
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p
                className="text-xs font-semibold mb-1"
                style={{ color: "oklch(0.35 0.02 60)" }}
              >
                Product Image
              </p>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                data-ocid="admin.edit_product.upload_button"
                className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors hover:bg-amber-50"
                style={{
                  borderColor: "oklch(0.62 0.12 75)",
                  color: "oklch(0.55 0.10 75)",
                }}
              >
                <Upload size={12} /> Upload Image
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </div>
          </div>

          {/* Name */}
          <div>
            <label
              htmlFor="edit-product-name"
              className="block text-xs font-semibold mb-1"
              style={{ color: "oklch(0.35 0.02 60)" }}
            >
              Product Name
            </label>
            <input
              id="edit-product-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-ocid="admin.edit_product.name.input"
              className="w-full px-3 py-2 rounded-xl text-sm border outline-none"
              style={{
                borderColor: "oklch(0.88 0.02 75)",
                color: "oklch(0.25 0.02 60)",
              }}
            />
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="edit-product-description"
              className="block text-xs font-semibold mb-1"
              style={{ color: "oklch(0.35 0.02 60)" }}
            >
              Description
            </label>
            <textarea
              id="edit-product-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              data-ocid="admin.edit_product.description.textarea"
              className="w-full px-3 py-2 rounded-xl text-sm border outline-none resize-none"
              style={{
                borderColor: "oklch(0.88 0.02 75)",
                color: "oklch(0.25 0.02 60)",
              }}
            />
          </div>

          {/* Price & Stock */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="edit-product-price"
                className="block text-xs font-semibold mb-1"
                style={{ color: "oklch(0.35 0.02 60)" }}
              >
                Price (₹)
              </label>
              <input
                id="edit-product-price"
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                data-ocid="admin.edit_product.price.input"
                className="w-full px-3 py-2 rounded-xl text-sm border outline-none"
                style={{
                  borderColor: "oklch(0.88 0.02 75)",
                  color: "oklch(0.25 0.02 60)",
                }}
              />
            </div>
            <div>
              <label
                htmlFor="edit-product-stock"
                className="block text-xs font-semibold mb-1"
                style={{ color: "oklch(0.35 0.02 60)" }}
              >
                Stock
              </label>
              <input
                id="edit-product-stock"
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                data-ocid="admin.edit_product.stock.input"
                className="w-full px-3 py-2 rounded-xl text-sm border outline-none"
                style={{
                  borderColor: "oklch(0.88 0.02 75)",
                  color: "oklch(0.25 0.02 60)",
                }}
              />
            </div>
          </div>
        </div>

        <div
          className="flex gap-3 px-6 py-4 border-t"
          style={{ borderColor: "oklch(0.92 0.01 75)" }}
        >
          <button
            type="button"
            onClick={onClose}
            data-ocid="admin.edit_product.cancel_button"
            className="flex-1 py-2 rounded-xl text-sm font-semibold border transition-colors hover:bg-stone-50"
            style={{
              borderColor: "oklch(0.88 0.02 75)",
              color: "oklch(0.45 0.03 60)",
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            data-ocid="admin.edit_product.save_button"
            className="flex-1 py-2 rounded-xl text-sm font-semibold transition-all hover:scale-[1.01]"
            style={{
              backgroundColor: "oklch(0.62 0.12 75)",
              color: "white",
            }}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Settings Tab ─────────────────────────────────────────────────────────────

function SettingsTab() {
  // Change Password
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwError, setPwError] = useState("");

  // Sub-users
  const [subUsers, setSubUsers] = useState<SubUser[]>(() => getSubUsers());
  const [newUserName, setNewUserName] = useState("");
  const [newUserUsername, setNewUserUsername] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [editingUser, setEditingUser] = useState<string | null>(null);
  const [editPassword, setEditPassword] = useState("");

  // SEO
  const [seo, setSeo] = useState<SEOSettings>(() => getSEOSettings());

  // Banner uploads
  const heroRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];
  const aboutRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const [heroPreviews, setHeroPreviews] = useState<(string | null)[]>(() =>
    [1, 2, 3, 4].map((n) => localStorage.getItem(`ajwad_hero_img_${n}`)),
  );
  const [aboutPreviews, setAboutPreviews] = useState<(string | null)[]>(() =>
    [1, 2].map((n) => localStorage.getItem(`ajwad_about_img_${n}`)),
  );

  // ── Change Password ──────────────────────────────────────────────────────
  function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwError("");
    if (currentPw !== getSuperPassword()) {
      setPwError("Current password is incorrect");
      return;
    }
    if (newPw.length < 6) {
      setPwError("New password must be at least 6 characters");
      return;
    }
    if (newPw !== confirmPw) {
      setPwError("New passwords do not match");
      return;
    }
    setSuperPassword(newPw);
    setCurrentPw("");
    setNewPw("");
    setConfirmPw("");
    toast.success("Password updated successfully");
  }

  // ── Sub-users ────────────────────────────────────────────────────────────
  function handleAddUser(e: React.FormEvent) {
    e.preventDefault();
    if (
      !newUserName.trim() ||
      !newUserUsername.trim() ||
      !newUserPassword.trim()
    ) {
      toast.error("All fields are required");
      return;
    }
    const existing = getSubUsers().find(
      (u) => u.username === newUserUsername.trim(),
    );
    if (existing) {
      toast.error("Username already exists");
      return;
    }
    addSubUser({
      name: newUserName.trim(),
      username: newUserUsername.trim(),
      password: newUserPassword.trim(),
    });
    setSubUsers(getSubUsers());
    setNewUserName("");
    setNewUserUsername("");
    setNewUserPassword("");
    toast.success("User added successfully");
  }

  function handleDeleteUser(username: string) {
    deleteSubUser(username);
    setSubUsers(getSubUsers());
    toast.success("User deleted");
  }

  function handleSaveEditPassword(username: string) {
    if (!editPassword.trim()) {
      toast.error("Password cannot be empty");
      return;
    }
    updateSubUser(username, { password: editPassword.trim() });
    setSubUsers(getSubUsers());
    setEditingUser(null);
    setEditPassword("");
    toast.success("Password updated");
  }

  // ── SEO ──────────────────────────────────────────────────────────────────
  function handleSaveSEO(e: React.FormEvent) {
    e.preventDefault();
    saveSEOSettings(seo);
    applySEOToDocument(seo);
    toast.success("SEO settings saved");
  }

  // ── Banner Uploads ───────────────────────────────────────────────────────
  async function handleHeroUpload(
    index: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const base64 = await readFileAsBase64(file);
      localStorage.setItem(`ajwad_hero_img_${index + 1}`, base64);
      setHeroPreviews((prev) => {
        const next = [...prev];
        next[index] = base64;
        return next;
      });
      toast.success(`Hero Image ${index + 1} updated`);
    } catch {
      toast.error("Failed to upload image");
    }
  }

  async function handleAboutUpload(
    index: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const base64 = await readFileAsBase64(file);
      localStorage.setItem(`ajwad_about_img_${index + 1}`, base64);
      setAboutPreviews((prev) => {
        const next = [...prev];
        next[index] = base64;
        return next;
      });
      toast.success(`About Image ${index + 1} updated`);
    } catch {
      toast.error("Failed to upload image");
    }
  }

  const sectionTitle = (title: string) => (
    <h3
      className="font-display font-bold text-base mb-4 pb-2 border-b"
      style={{
        color: "oklch(0.18 0.02 60)",
        borderColor: "oklch(0.92 0.01 75)",
      }}
    >
      {title}
    </h3>
  );

  const labelCls = "block text-xs font-semibold mb-1";
  const labelColor = { color: "oklch(0.35 0.02 60)" };

  const inputStyle = {
    className:
      "w-full px-3 py-2 rounded-xl text-sm border outline-none transition-colors",
    style: {
      borderColor: "oklch(0.88 0.02 75)",
      backgroundColor: "white",
      color: "oklch(0.25 0.02 60)",
    },
  };

  return (
    <div className="space-y-10" data-ocid="admin.settings.panel">
      {/* ── 1. Change Password ──────────────────────────────────────────── */}
      <div
        className="bg-white rounded-2xl shadow-sm p-6"
        style={{ border: "1px solid oklch(0.92 0.01 75)" }}
      >
        {sectionTitle("Change Super Admin Password")}
        <form onSubmit={handleChangePassword} className="max-w-md space-y-3">
          <div>
            <label
              htmlFor="settings-current-pw"
              className={labelCls}
              style={labelColor}
            >
              Current Password
            </label>
            <input
              id="settings-current-pw"
              type="password"
              value={currentPw}
              onChange={(e) => setCurrentPw(e.target.value)}
              placeholder="Current password"
              data-ocid="settings.current_password.input"
              {...inputStyle}
            />
          </div>
          <div>
            <label
              htmlFor="settings-new-pw"
              className={labelCls}
              style={labelColor}
            >
              New Password
            </label>
            <input
              id="settings-new-pw"
              type="password"
              value={newPw}
              onChange={(e) => setNewPw(e.target.value)}
              placeholder="New password (min 6 chars)"
              data-ocid="settings.new_password.input"
              {...inputStyle}
            />
          </div>
          <div>
            <label
              htmlFor="settings-confirm-pw"
              className={labelCls}
              style={labelColor}
            >
              Confirm New Password
            </label>
            <input
              id="settings-confirm-pw"
              type="password"
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              placeholder="Confirm new password"
              data-ocid="settings.confirm_password.input"
              {...inputStyle}
            />
          </div>
          {pwError && (
            <p
              className="text-xs"
              style={{ color: "oklch(0.55 0.20 25)" }}
              data-ocid="settings.password.error_state"
            >
              {pwError}
            </p>
          )}
          <button
            type="submit"
            data-ocid="settings.change_password.submit_button"
            className="px-6 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.01]"
            style={{ backgroundColor: "oklch(0.62 0.12 75)", color: "white" }}
          >
            Update Password
          </button>
        </form>
      </div>

      {/* ── 2. User Management ─────────────────────────────────────────── */}
      <div
        className="bg-white rounded-2xl shadow-sm p-6"
        style={{ border: "1px solid oklch(0.92 0.01 75)" }}
      >
        {sectionTitle("User Management")}

        {/* User list */}
        {subUsers.length === 0 ? (
          <p
            className="text-sm mb-6"
            style={{ color: "oklch(0.55 0.03 60)" }}
            data-ocid="settings.users.empty_state"
          >
            No sub-users yet. Add one below.
          </p>
        ) : (
          <div
            className="rounded-xl overflow-hidden mb-6"
            style={{ border: "1px solid oklch(0.92 0.01 75)" }}
            data-ocid="settings.users.table"
          >
            {subUsers.map((user, i) => (
              <div
                key={user.username}
                data-ocid={`settings.users.row.${i + 1}`}
                className="flex items-center gap-4 px-4 py-3 hover:bg-amber-50/30 transition-colors"
                style={{
                  borderBottom:
                    i < subUsers.length - 1
                      ? "1px solid oklch(0.95 0.01 75)"
                      : "none",
                }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: "oklch(0.93 0.04 75)" }}
                >
                  <User size={14} style={{ color: "oklch(0.55 0.10 75)" }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "oklch(0.25 0.02 60)" }}
                  >
                    {user.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.55 0.03 60)" }}
                  >
                    @{user.username}
                  </p>
                </div>
                {editingUser === user.username ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="password"
                      value={editPassword}
                      onChange={(e) => setEditPassword(e.target.value)}
                      placeholder="New password"
                      data-ocid={`settings.users.edit_password.input.${i + 1}`}
                      className="px-2 py-1 rounded-lg border text-xs outline-none w-32"
                      style={{
                        borderColor: "oklch(0.88 0.02 75)",
                        color: "oklch(0.25 0.02 60)",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveEditPassword(user.username)}
                      data-ocid={`settings.users.save_button.${i + 1}`}
                      className="text-xs font-semibold px-2 py-1 rounded-lg"
                      style={{
                        backgroundColor: "oklch(0.55 0.15 145)",
                        color: "white",
                      }}
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingUser(null);
                        setEditPassword("");
                      }}
                      data-ocid={`settings.users.cancel_button.${i + 1}`}
                      className="text-xs px-2 py-1 rounded-lg"
                      style={{ color: "oklch(0.55 0.03 60)" }}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingUser(user.username);
                        setEditPassword("");
                      }}
                      data-ocid={`settings.users.edit_button.${i + 1}`}
                      className="p-1.5 rounded-lg hover:bg-amber-100 transition-colors"
                      title="Edit password"
                      style={{ color: "oklch(0.55 0.10 75)" }}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteUser(user.username)}
                      data-ocid={`settings.users.delete_button.${i + 1}`}
                      className="p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                      title="Delete user"
                      style={{ color: "oklch(0.55 0.18 25)" }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Add new user */}
        <h4
          className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: "oklch(0.62 0.12 75)" }}
        >
          Add New User
        </h4>
        <form
          onSubmit={handleAddUser}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3"
        >
          <div>
            <label
              htmlFor="add-user-name"
              className={labelCls}
              style={labelColor}
            >
              Full Name
            </label>
            <input
              id="add-user-name"
              type="text"
              value={newUserName}
              onChange={(e) => setNewUserName(e.target.value)}
              placeholder="e.g. Store Manager"
              data-ocid="settings.add_user.name.input"
              {...inputStyle}
            />
          </div>
          <div>
            <label
              htmlFor="add-user-username"
              className={labelCls}
              style={labelColor}
            >
              Username
            </label>
            <input
              id="add-user-username"
              type="text"
              value={newUserUsername}
              onChange={(e) => setNewUserUsername(e.target.value)}
              placeholder="e.g. manager1"
              data-ocid="settings.add_user.username.input"
              {...inputStyle}
            />
          </div>
          <div>
            <label
              htmlFor="add-user-password"
              className={labelCls}
              style={labelColor}
            >
              Password
            </label>
            <input
              id="add-user-password"
              type="password"
              value={newUserPassword}
              onChange={(e) => setNewUserPassword(e.target.value)}
              placeholder="Password"
              data-ocid="settings.add_user.password.input"
              {...inputStyle}
            />
          </div>
          <div className="sm:col-span-3">
            <button
              type="submit"
              data-ocid="settings.add_user.submit_button"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.01]"
              style={{ backgroundColor: "oklch(0.62 0.12 75)", color: "white" }}
            >
              <Plus size={14} /> Add User
            </button>
          </div>
        </form>
      </div>

      {/* ── 3. SEO Settings ────────────────────────────────────────────── */}
      <div
        className="bg-white rounded-2xl shadow-sm p-6"
        style={{ border: "1px solid oklch(0.92 0.01 75)" }}
      >
        {sectionTitle("Google SEO Settings")}
        <form onSubmit={handleSaveSEO} className="max-w-xl space-y-4">
          <div>
            <label htmlFor="seo-title" className={labelCls} style={labelColor}>
              Page Title
            </label>
            <input
              id="seo-title"
              type="text"
              value={seo.title}
              onChange={(e) => setSeo((s) => ({ ...s, title: e.target.value }))}
              placeholder="AJWAD The Perfume Store..."
              data-ocid="settings.seo.title.input"
              {...inputStyle}
            />
            <p
              className="text-xs mt-1"
              style={{ color: "oklch(0.60 0.03 60)" }}
            >
              {seo.title.length}/60 chars (recommended max 60)
            </p>
          </div>
          <div>
            <label
              htmlFor="seo-description"
              className={labelCls}
              style={labelColor}
            >
              Meta Description
            </label>
            <textarea
              id="seo-description"
              value={seo.description}
              onChange={(e) =>
                setSeo((s) => ({ ...s, description: e.target.value }))
              }
              rows={3}
              placeholder="Discover premium Arabian fragrances..."
              data-ocid="settings.seo.description.textarea"
              className="w-full px-3 py-2 rounded-xl text-sm border outline-none resize-none transition-colors"
              style={{
                borderColor: "oklch(0.88 0.02 75)",
                backgroundColor: "white",
                color: "oklch(0.25 0.02 60)",
              }}
            />
            <p
              className="text-xs mt-1"
              style={{ color: "oklch(0.60 0.03 60)" }}
            >
              {seo.description.length}/160 chars (recommended max 160)
            </p>
          </div>
          <div>
            <label
              htmlFor="seo-keywords"
              className={labelCls}
              style={labelColor}
            >
              Keywords (comma-separated)
            </label>
            <input
              id="seo-keywords"
              type="text"
              value={seo.keywords}
              onChange={(e) =>
                setSeo((s) => ({ ...s, keywords: e.target.value }))
              }
              placeholder="ajwad perfume, oud, Mangalore..."
              data-ocid="settings.seo.keywords.input"
              {...inputStyle}
            />
          </div>
          <div>
            <label
              htmlFor="seo-og-image"
              className={labelCls}
              style={labelColor}
            >
              OG Image URL (for social sharing)
            </label>
            <input
              id="seo-og-image"
              type="url"
              value={seo.ogImageUrl}
              onChange={(e) =>
                setSeo((s) => ({ ...s, ogImageUrl: e.target.value }))
              }
              placeholder="https://ajwad.in/og-image.jpg"
              data-ocid="settings.seo.og_image.input"
              {...inputStyle}
            />
          </div>
          <button
            type="submit"
            data-ocid="settings.seo.save_button"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.01]"
            style={{ backgroundColor: "oklch(0.62 0.12 75)", color: "white" }}
          >
            Save SEO Settings
          </button>
        </form>
      </div>

      {/* ── 4. Homepage Banners ─────────────────────────────────────────── */}
      <div
        className="bg-white rounded-2xl shadow-sm p-6"
        style={{ border: "1px solid oklch(0.92 0.01 75)" }}
      >
        {sectionTitle("Homepage Banner Images")}
        <p className="text-xs mb-5" style={{ color: "oklch(0.55 0.03 60)" }}>
          Upload custom images for the hero grid and about section. Images are
          stored locally in your browser.
        </p>

        {/* Hero images */}
        <h4
          className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: "oklch(0.62 0.12 75)" }}
        >
          Hero Grid (4 images)
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx}>
              <div
                className="relative rounded-xl overflow-hidden aspect-square mb-2"
                style={{ border: "1px solid oklch(0.88 0.02 75)" }}
              >
                <img
                  src={heroPreviews[idx] ?? PRODUCTS[idx]?.image ?? ""}
                  alt={`Hero ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                  <button
                    type="button"
                    onClick={() => heroRefs[idx].current?.click()}
                    data-ocid={`settings.hero_img.upload_button.${idx + 1}`}
                    className="p-2 rounded-full"
                    style={{ backgroundColor: "oklch(0.78 0.115 80)" }}
                  >
                    <Upload
                      size={16}
                      style={{ color: "oklch(0.12 0.01 60)" }}
                    />
                  </button>
                </div>
              </div>
              <p
                className="text-xs text-center"
                style={{ color: "oklch(0.55 0.03 60)" }}
              >
                Hero Image {idx + 1}
              </p>
              <input
                ref={heroRefs[idx]}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleHeroUpload(idx, e)}
              />
            </div>
          ))}
        </div>

        {/* About images */}
        <h4
          className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: "oklch(0.62 0.12 75)" }}
        >
          About Section (2 images)
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[0, 1].map((idx) => (
            <div key={idx}>
              <div
                className="relative rounded-xl overflow-hidden aspect-square mb-2"
                style={{ border: "1px solid oklch(0.88 0.02 75)" }}
              >
                <img
                  src={aboutPreviews[idx] ?? PRODUCTS[10 + idx]?.image ?? ""}
                  alt={`About ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                >
                  <button
                    type="button"
                    onClick={() => aboutRefs[idx].current?.click()}
                    data-ocid={`settings.about_img.upload_button.${idx + 1}`}
                    className="p-2 rounded-full"
                    style={{ backgroundColor: "oklch(0.78 0.115 80)" }}
                  >
                    <Upload
                      size={16}
                      style={{ color: "oklch(0.12 0.01 60)" }}
                    />
                  </button>
                </div>
              </div>
              <p
                className="text-xs text-center"
                style={{ color: "oklch(0.55 0.03 60)" }}
              >
                About Image {idx + 1}
              </p>
              <input
                ref={aboutRefs[idx]}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleAboutUpload(idx, e)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Admin Component ─────────────────────────────────────────────────────

export default function Admin() {
  const [session, setSession] = useState<AdminSession | null>(() => {
    try {
      const stored = sessionStorage.getItem("ajwad_admin_session");
      if (stored) return JSON.parse(stored) as AdminSession;
    } catch {
      // ignore
    }
    // Backwards compat: old boolean session
    if (sessionStorage.getItem("ajwad_admin") === "true") {
      return { role: "super", name: "Super Admin", username: "admin" };
    }
    return null;
  });

  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState<
    "products" | "orders" | "settings"
  >("products");

  // Products state
  const [products, setProducts] = useState<Product[]>(() =>
    PRODUCTS.map((p) => ({
      ...p,
      active: p.active !== false,
      image: getProductImage(p.id, p.image),
    })),
  );
  const [productSearch, setProductSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Orders state
  const [orders, setOrders] = useState<Order[]>(() => initOrders());

  useEffect(() => {
    const interval = setInterval(() => {
      const stored = localStorage.getItem("ajwad_orders");
      if (stored) {
        try {
          setOrders(JSON.parse(stored) as Order[]);
        } catch {
          // ignore
        }
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const result = validateLogin(usernameInput.trim(), passwordInput);
    if (result) {
      const newSession: AdminSession = {
        role: result.role,
        name: result.name,
        username: usernameInput.trim(),
      };
      sessionStorage.setItem("ajwad_admin_session", JSON.stringify(newSession));
      sessionStorage.setItem("ajwad_admin", "true");
      setSession(newSession);
      setLoginError("");
    } else {
      setLoginError("Incorrect username or password. Please try again.");
    }
  }

  function handleLogout() {
    sessionStorage.removeItem("ajwad_admin_session");
    sessionStorage.removeItem("ajwad_admin");
    setSession(null);
    setPasswordInput("");
    setUsernameInput("");
  }

  function toggleProductActive(id: number) {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p)),
    );
  }

  function updateProductPrice(id: number, value: string) {
    const num = Number.parseInt(value, 10);
    if (!Number.isNaN(num) && num > 0) {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, price: num } : p)),
      );
    }
  }

  function updateProductStock(id: number, value: string) {
    const num = Number.parseInt(value, 10);
    if (!Number.isNaN(num) && num >= 0) {
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, stock: num } : p)),
      );
    }
  }

  function handleSaveProduct(updated: Product) {
    setProducts((prev) =>
      prev.map((p) => (p.id === updated.id ? { ...updated } : p)),
    );
    setEditingProduct(null);
    toast.success("Product updated");
  }

  function updateOrderStatus(id: string, status: string) {
    const updated = orders.map((o) => (o.id === id ? { ...o, status } : o));
    setOrders(updated);
    localStorage.setItem("ajwad_orders", JSON.stringify(updated));
  }

  const filteredProducts = products.filter(
    (p) =>
      !productSearch ||
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase()),
  );

  const availableTabs =
    session?.role === "super"
      ? (["products", "orders", "settings"] as const)
      : (["products", "orders"] as const);

  const tabLabels: Record<string, { label: string; icon: React.ReactNode }> = {
    products: { label: "Products", icon: <Package size={14} /> },
    orders: { label: "Orders", icon: <ShoppingBag size={14} /> },
    settings: { label: "Settings", icon: <Settings size={14} /> },
  };

  // ── Login Page ────────────────────────────────────────────────────────────
  if (!session) {
    return (
      <main
        className="min-h-screen flex items-center justify-center px-4"
        style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
      >
        <div
          className="bg-white rounded-3xl p-10 w-full max-w-md shadow-lg"
          style={{ border: "1px solid oklch(0.90 0.02 75)" }}
          data-ocid="admin.dialog"
        >
          <div className="text-center mb-8">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: "oklch(0.14 0.02 60)" }}
            >
              <Lock size={24} style={{ color: "oklch(0.78 0.115 80)" }} />
            </div>
            <h1
              className="font-display font-bold text-2xl"
              style={{ color: "oklch(0.18 0.02 60)" }}
            >
              Admin Dashboard
            </h1>
            <p
              className="text-sm mt-1"
              style={{ color: "oklch(0.55 0.03 60)" }}
            >
              AJWAD The Perfume Store
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Username */}
            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-semibold mb-2"
                style={{ color: "oklch(0.35 0.02 60)" }}
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                value={usernameInput}
                onChange={(e) => {
                  setUsernameInput(e.target.value);
                  setLoginError("");
                }}
                placeholder="Enter username (admin)"
                data-ocid="admin.username.input"
                autoComplete="username"
                className="w-full px-4 py-3 rounded-xl text-sm border outline-none transition-colors"
                style={{
                  borderColor: loginError
                    ? "oklch(0.62 0.20 25)"
                    : "oklch(0.88 0.02 75)",
                  backgroundColor: "oklch(0.98 0.004 75)",
                  color: "oklch(0.25 0.02 60)",
                }}
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold mb-2"
                style={{ color: "oklch(0.35 0.02 60)" }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setLoginError("");
                  }}
                  placeholder="Enter password"
                  data-ocid="admin.password.input"
                  autoComplete="current-password"
                  className="w-full px-4 py-3 pr-11 rounded-xl text-sm border outline-none transition-colors"
                  style={{
                    borderColor: loginError
                      ? "oklch(0.62 0.20 25)"
                      : "oklch(0.88 0.02 75)",
                    backgroundColor: "oklch(0.98 0.004 75)",
                    color: "oklch(0.25 0.02 60)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  data-ocid="admin.show_password.toggle"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "oklch(0.55 0.03 60)" }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {loginError && (
                <p
                  className="text-xs mt-1.5"
                  style={{ color: "oklch(0.55 0.20 25)" }}
                  data-ocid="admin.login.error_state"
                >
                  {loginError}
                </p>
              )}
            </div>

            <button
              type="submit"
              data-ocid="admin.login.submit_button"
              className="w-full py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.01]"
              style={{
                backgroundColor: "oklch(0.62 0.12 75)",
                color: "white",
              }}
            >
              Login to Dashboard
            </button>
          </form>

          <p
            className="text-center text-xs mt-5"
            style={{ color: "oklch(0.65 0.03 60)" }}
          >
            Super admin: username <strong>admin</strong>
          </p>
        </div>
      </main>
    );
  }

  // ── Dashboard ─────────────────────────────────────────────────────────────
  return (
    <>
      <main
        className="min-h-screen"
        style={{ backgroundColor: "oklch(0.97 0.006 75)" }}
      >
        {/* Dashboard Header */}
        <div
          className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur shadow-sm"
          style={{ borderColor: "oklch(0.90 0.02 75)" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: "oklch(0.14 0.02 60)" }}
              >
                <span
                  className="text-xs font-bold"
                  style={{ color: "oklch(0.78 0.115 80)" }}
                >
                  A
                </span>
              </div>
              <div>
                <p
                  className="text-sm font-bold"
                  style={{ color: "oklch(0.18 0.02 60)" }}
                >
                  AJWAD Admin — {session.name}
                </p>
                <p className="text-xs" style={{ color: "oklch(0.55 0.03 60)" }}>
                  {session.role === "super" ? "Super Admin" : "Staff"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              data-ocid="admin.logout.button"
              className="flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors hover:bg-stone-100"
              style={{ color: "oklch(0.45 0.03 60)" }}
            >
              <LogOut size={15} />
              Logout
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              {
                label: "Total Products",
                val: products.length,
                icon: <Package size={18} />,
              },
              {
                label: "Active Products",
                val: products.filter((p) => p.active).length,
                icon: "✓",
              },
              {
                label: "Total Orders",
                val: orders.length,
                icon: <ShoppingBag size={18} />,
              },
              {
                label: "Revenue",
                val: formatPrice(orders.reduce((s, o) => s + o.total, 0)),
                icon: "₹",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-5 shadow-sm"
                style={{ border: "1px solid oklch(0.92 0.01 75)" }}
              >
                <div className="flex items-center justify-between mb-2">
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.55 0.03 60)" }}
                  >
                    {stat.label}
                  </p>
                  <span style={{ color: "oklch(0.62 0.12 75)" }}>
                    {stat.icon}
                  </span>
                </div>
                <p
                  className="font-bold text-xl"
                  style={{ color: "oklch(0.18 0.02 60)" }}
                >
                  {stat.val}
                </p>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div
            className="flex gap-1 p-1 rounded-xl mb-6 w-fit"
            style={{ backgroundColor: "oklch(0.93 0.02 75)" }}
          >
            {availableTabs.map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setActiveTab(tab)}
                data-ocid={`admin.${tab}.tab`}
                className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all"
                style={
                  activeTab === tab
                    ? {
                        backgroundColor: "white",
                        color: "oklch(0.18 0.02 60)",
                        boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
                      }
                    : { color: "oklch(0.50 0.03 60)" }
                }
              >
                {tabLabels[tab].icon}
                {tabLabels[tab].label}
              </button>
            ))}
          </div>

          {/* Products Tab */}
          {activeTab === "products" && (
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative flex-1 max-w-xs">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2"
                    style={{ color: "oklch(0.55 0.03 60)" }}
                  />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    data-ocid="admin.products.search_input"
                    className="w-full pl-9 pr-4 py-2 rounded-xl text-sm border outline-none"
                    style={{
                      borderColor: "oklch(0.88 0.02 75)",
                      backgroundColor: "white",
                      color: "oklch(0.25 0.02 60)",
                    }}
                  />
                </div>
                <p className="text-xs" style={{ color: "oklch(0.55 0.03 60)" }}>
                  {filteredProducts.length} product
                  {filteredProducts.length !== 1 ? "s" : ""}
                </p>
              </div>

              <div
                className="bg-white rounded-2xl shadow-sm"
                style={{
                  border: "1px solid oklch(0.92 0.01 75)",
                  overflow: "hidden",
                }}
                data-ocid="admin.products.table"
              >
                <div style={{ overflowX: "auto", width: "100%" }}>
                  <table
                    style={{
                      width: "100%",
                      minWidth: "640px",
                      fontSize: "14px",
                      borderCollapse: "collapse",
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "oklch(0.97 0.006 75)",
                          borderBottom: "1px solid oklch(0.92 0.01 75)",
                        }}
                      >
                        {[
                          "Product",
                          "Category",
                          "Price (₹)",
                          "Stock",
                          "Active",
                          "Edit",
                        ].map((h) => (
                          <th
                            key={h}
                            className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide whitespace-nowrap"
                            style={{ color: "oklch(0.50 0.03 60)" }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.length === 0 ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-5 py-10 text-center text-sm"
                            style={{ color: "oklch(0.55 0.03 60)" }}
                            data-ocid="admin.products.empty_state"
                          >
                            No products match your search
                          </td>
                        </tr>
                      ) : (
                        filteredProducts.map((p, i) => (
                          <tr
                            key={p.id}
                            data-ocid={`admin.products.row.${i + 1}`}
                            className="transition-colors hover:bg-amber-50/40"
                            style={{
                              borderBottom: "1px solid oklch(0.95 0.01 75)",
                            }}
                          >
                            <td className="px-4 py-3">
                              <div
                                className="flex items-center gap-3"
                                style={{ minWidth: "180px" }}
                              >
                                <img
                                  src={getProductImage(p.id, p.image)}
                                  alt={p.name}
                                  style={{
                                    width: "40px",
                                    height: "40px",
                                    objectFit: "cover",
                                    borderRadius: "8px",
                                    flexShrink: 0,
                                  }}
                                />
                                <span
                                  className="font-medium text-xs"
                                  style={{
                                    color: "oklch(0.25 0.02 60)",
                                    display: "-webkit-box",
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                    maxWidth: "140px",
                                  }}
                                >
                                  {p.name}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span
                                className="text-xs font-medium px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: "oklch(0.95 0.03 75)",
                                  color: "oklch(0.50 0.08 75)",
                                }}
                              >
                                {p.category}
                              </span>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <input
                                type="number"
                                value={p.price}
                                onChange={(e) =>
                                  updateProductPrice(p.id, e.target.value)
                                }
                                data-ocid={`admin.products.price.${i + 1}`}
                                className="w-24 px-2 py-1 rounded-lg border text-xs outline-none"
                                style={{
                                  borderColor: "oklch(0.88 0.02 75)",
                                  color: "oklch(0.25 0.02 60)",
                                }}
                              />
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <input
                                type="number"
                                value={p.stock}
                                onChange={(e) =>
                                  updateProductStock(p.id, e.target.value)
                                }
                                data-ocid={`admin.products.stock.${i + 1}`}
                                className="w-20 px-2 py-1 rounded-lg border text-xs outline-none"
                                style={{
                                  borderColor: "oklch(0.88 0.02 75)",
                                  color: "oklch(0.25 0.02 60)",
                                }}
                              />
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => toggleProductActive(p.id)}
                                data-ocid={`admin.products.active.${i + 1}`}
                                className="relative inline-flex h-5 w-9 rounded-full transition-colors"
                                style={{
                                  backgroundColor: p.active
                                    ? "oklch(0.55 0.15 145)"
                                    : "oklch(0.78 0.02 60)",
                                }}
                              >
                                <span
                                  className="inline-block h-4 w-4 rounded-full bg-white transition-transform m-0.5"
                                  style={{
                                    transform: p.active
                                      ? "translateX(16px)"
                                      : "translateX(0)",
                                  }}
                                />
                              </button>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => setEditingProduct(p)}
                                data-ocid={`admin.products.edit_button.${i + 1}`}
                                className="p-1.5 rounded-lg hover:bg-amber-100 transition-colors"
                                title="Edit product"
                                style={{ color: "oklch(0.55 0.10 75)" }}
                              >
                                <Pencil size={14} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === "orders" && (
            <div>
              <div
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
                style={{ border: "1px solid oklch(0.92 0.01 75)" }}
                data-ocid="admin.orders.table"
              >
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "oklch(0.97 0.006 75)",
                          borderBottom: "1px solid oklch(0.92 0.01 75)",
                        }}
                      >
                        {[
                          "Order ID",
                          "Customer",
                          "Phone",
                          "Total",
                          "Payment",
                          "Date",
                          "Status",
                        ].map((h) => (
                          <th
                            key={h}
                            className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-wide"
                            style={{ color: "oklch(0.50 0.03 60)" }}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {orders.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-5 py-12 text-center"
                            data-ocid="admin.orders.empty_state"
                          >
                            <p
                              className="text-sm"
                              style={{ color: "oklch(0.55 0.03 60)" }}
                            >
                              No orders yet
                            </p>
                          </td>
                        </tr>
                      ) : (
                        orders.map((order, i) => (
                          <tr
                            key={order.id}
                            data-ocid={`admin.orders.row.${i + 1}`}
                            className="hover:bg-amber-50/40 transition-colors"
                            style={{
                              borderBottom: "1px solid oklch(0.95 0.01 75)",
                            }}
                          >
                            <td className="px-5 py-3">
                              <span
                                className="font-mono text-xs font-semibold"
                                style={{ color: "oklch(0.62 0.12 75)" }}
                              >
                                {order.id}
                              </span>
                            </td>
                            <td className="px-5 py-3">
                              <span
                                className="text-xs font-medium"
                                style={{ color: "oklch(0.25 0.02 60)" }}
                              >
                                {order.customer}
                              </span>
                            </td>
                            <td className="px-5 py-3">
                              <span
                                className="text-xs"
                                style={{ color: "oklch(0.45 0.03 60)" }}
                              >
                                {order.phone}
                              </span>
                            </td>
                            <td className="px-5 py-3">
                              <span
                                className="text-xs font-semibold"
                                style={{ color: "oklch(0.25 0.02 60)" }}
                              >
                                {formatPrice(order.total)}
                              </span>
                            </td>
                            <td className="px-5 py-3">
                              <span
                                className="text-xs font-medium px-2 py-0.5 rounded-full capitalize"
                                style={{
                                  backgroundColor:
                                    order.paymentMethod === "cod"
                                      ? "oklch(0.95 0.04 80)"
                                      : "oklch(0.93 0.06 230)",
                                  color:
                                    order.paymentMethod === "cod"
                                      ? "oklch(0.55 0.12 75)"
                                      : "oklch(0.45 0.15 230)",
                                }}
                              >
                                {order.paymentMethod === "cod"
                                  ? "COD"
                                  : "Online"}
                              </span>
                            </td>
                            <td className="px-5 py-3">
                              <span
                                className="text-xs"
                                style={{ color: "oklch(0.50 0.03 60)" }}
                              >
                                {new Date(order.date).toLocaleDateString(
                                  "en-IN",
                                )}
                              </span>
                            </td>
                            <td className="px-5 py-3">
                              <div className="relative">
                                <select
                                  value={order.status}
                                  onChange={(e) =>
                                    updateOrderStatus(order.id, e.target.value)
                                  }
                                  data-ocid={`admin.orders.status.${i + 1}`}
                                  className="text-xs font-semibold pl-2 pr-6 py-1 rounded-full border-0 outline-none appearance-none cursor-pointer"
                                  style={{
                                    backgroundColor: `${STATUS_COLORS[order.status] || "oklch(0.78 0.115 80)"}22`,
                                    color:
                                      STATUS_COLORS[order.status] ||
                                      "oklch(0.78 0.115 80)",
                                  }}
                                >
                                  {STATUS_OPTIONS.map((s) => (
                                    <option key={s} value={s}>
                                      {s.charAt(0).toUpperCase() + s.slice(1)}
                                    </option>
                                  ))}
                                </select>
                                <ChevronDown
                                  size={10}
                                  className="absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none"
                                  style={{
                                    color:
                                      STATUS_COLORS[order.status] ||
                                      "oklch(0.78 0.115 80)",
                                  }}
                                />
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Settings Tab — super admin only */}
          {activeTab === "settings" && session.role === "super" && (
            <SettingsTab />
          )}
        </div>
      </main>

      {/* Edit Product Modal */}
      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleSaveProduct}
        />
      )}
    </>
  );
}

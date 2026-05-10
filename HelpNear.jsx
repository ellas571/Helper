import { useState, useEffect, useRef } from "react";
import {
  Heart, MapPin, Clock, Star, Shield, ChevronRight, Plus, Search,
  MessageCircle, User, Home, CheckCircle, AlertTriangle, Zap,
  ArrowLeft, Send, Flag, X, Bell, Filter, Award, TrendingUp,
  Package, Wrench, ShoppingCart, Car, BookOpen, Smile, MoreVertical,
  Camera, Edit3, Check, ChevronUp
} from "lucide-react";

// ─── SEED DATA ───────────────────────────────────────────────────────────────

const USERS = [
  { id: "u1", name: "Maya Chen", avatar: "MC", bio: "Retired teacher, love helping neighbors!", location: "Maple Street", joinedAt: "2023-01-15", trustScore: 840, trustLevel: "Champion", completedTasks: 47, requestedTasks: 12, averageRating: 4.9, totalRatings: 44, skills: ["Teaching", "Cooking", "Gardening"], badges: ["Top Helper", "Fast Responder", "5-Star Streak"] },
  { id: "u2", name: "James Park", avatar: "JP", bio: "Software engineer by day, community helper always.", location: "Oak Avenue", joinedAt: "2023-04-20", trustScore: 620, trustLevel: "Trusted", completedTasks: 28, requestedTasks: 8, averageRating: 4.7, totalRatings: 25, skills: ["Tech Help", "Moving", "Heavy Lifting"], badges: ["Tech Wizard", "Reliable"] },
  { id: "u3", name: "Sofia Ramirez", avatar: "SR", bio: "Nurse and proud community member 💛", location: "Pine Court", joinedAt: "2022-11-10", trustScore: 980, trustLevel: "Legend", completedTasks: 89, requestedTasks: 31, averageRating: 5.0, totalRatings: 87, skills: ["Medical Advice", "Eldercare", "Driving"], badges: ["Legend", "Community Hero", "100 Tasks", "Perfect Rating"] },
  { id: "u4", name: "Tom Nguyen", avatar: "TN", bio: "Dad of 3, carpenter, always down to help.", location: "Elm Road", joinedAt: "2023-07-01", trustScore: 410, trustLevel: "Helper", completedTasks: 15, requestedTasks: 6, averageRating: 4.5, totalRatings: 13, skills: ["Carpentry", "Plumbing", "Yard Work"], badges: ["Handy Helper"] },
  { id: "u5", name: "Priya Patel", avatar: "PP", bio: "Freelance designer, loves dogs & community events.", location: "Birch Lane", joinedAt: "2024-01-05", trustScore: 180, trustLevel: "Newcomer", completedTasks: 3, requestedTasks: 4, averageRating: 4.3, totalRatings: 3, skills: ["Design", "Dog Walking", "Photography"], badges: [] },
  { id: "u6", name: "Carlos Rivera", avatar: "CR", bio: "High school teacher, volunteer firefighter.", location: "Cedar Drive", joinedAt: "2023-02-28", trustScore: 730, trustLevel: "Trusted", completedTasks: 34, requestedTasks: 14, averageRating: 4.8, totalRatings: 31, skills: ["Driving", "Tutoring", "First Aid"], badges: ["First Responder", "Educator"] },
  { id: "u7", name: "Linda Walsh", avatar: "LW", bio: "Retired, looking for purpose and connection.", location: "Maple Street", joinedAt: "2023-09-12", trustScore: 290, trustLevel: "Helper", completedTasks: 9, requestedTasks: 18, averageRating: 4.6, totalRatings: 8, skills: ["Baking", "Pet Care", "Companionship"], badges: ["Sweet Neighbor"] },
  { id: "currentUser", name: "Alex Morgan", avatar: "AM", bio: "New to the neighborhood, eager to help!", location: "Walnut Street", joinedAt: "2024-03-01", trustScore: 340, trustLevel: "Helper", completedTasks: 11, requestedTasks: 5, averageRating: 4.7, totalRatings: 10, skills: ["Driving", "Tech Help", "Moving"], badges: ["Quick Starter"] },
];

const CATEGORIES = ["Groceries", "Tech Help", "Transport", "Yard Work", "Childcare", "Eldercare", "Moving", "Pet Care", "Cooking", "Repairs", "Tutoring", "Other"];

const HELP_REQUESTS = [
  { id: "t1", title: "Need a ride to hospital appointment", description: "My mom has a cardiology appointment this Thursday at 2pm at St. Mary's Hospital. She can't drive and I'll be at work. Would need pickup from 14 Maple St and return trip (~2hrs total). Happy to cover gas!", category: "Transport", urgency: "high", location: "Maple Street", createdBy: "u7", acceptedBy: null, status: "open", createdAt: "2024-03-10T09:00:00Z", completedAt: null, images: [], rating: null, ratingComment: null },
  { id: "t2", title: "Grocery run for elderly neighbor", description: "My neighbor Mrs. Johnson (85) needs someone to pick up her weekly groceries from Safeway. She has a list ready and cash. Very sweet lady, just needs a little help getting around.", category: "Groceries", urgency: "medium", location: "Oak Avenue", createdBy: "u2", acceptedBy: "u1", status: "active", createdAt: "2024-03-09T14:30:00Z", completedAt: null, images: [], rating: null, ratingComment: null },
  { id: "t3", title: "Fix leaky kitchen faucet", description: "My kitchen faucet has been dripping for weeks and I'm not handy at all. It's a standard washer replacement but I don't have the tools or know-how. Would really appreciate the help!", category: "Repairs", urgency: "low", location: "Pine Court", createdBy: "u3", acceptedBy: "u4", status: "completed", createdAt: "2024-03-01T11:00:00Z", completedAt: "2024-03-05T16:00:00Z", images: [], rating: 5, ratingComment: "Tom was amazing! Fixed it in 20 minutes and wouldn't accept any payment. True community hero!" },
  { id: "t4", title: "Help set up new laptop for my dad", description: "My dad (78) just got a new Windows laptop as a birthday gift. He needs someone patient to help set it up, transfer his photos, install his favorite programs, and show him the basics.", category: "Tech Help", urgency: "medium", location: "Birch Lane", createdBy: "u5", acceptedBy: null, status: "open", createdAt: "2024-03-11T08:00:00Z", completedAt: null, images: [], rating: null, ratingComment: null },
  { id: "t5", title: "Walk my dog while I recover from surgery", description: "I had knee surgery last week and my golden retriever Max needs his daily walks for the next 2 weeks. He's very friendly and well-trained. Morning walk ~30min around the block would be perfect.", category: "Pet Care", urgency: "high", location: "Cedar Drive", createdBy: "u6", acceptedBy: "u5", status: "active", createdAt: "2024-03-08T16:00:00Z", completedAt: null, images: [], rating: null, ratingComment: null },
  { id: "t6", title: "Math tutoring for 7th grader", description: "My daughter is struggling with pre-algebra and her confidence is low. Looking for someone patient with experience in middle school math to help her 2-3 times a week. We're in Elm Road area.", category: "Tutoring", urgency: "medium", location: "Elm Road", createdBy: "u4", acceptedBy: "u1", status: "completed", createdAt: "2024-02-20T10:00:00Z", completedAt: "2024-03-08T18:00:00Z", images: [], rating: 5, ratingComment: "Maya is an incredible tutor. My daughter went from failing to loving math!" },
  { id: "t7", title: "Help moving a heavy bookshelf upstairs", description: "Need two strong people to help carry a large IKEA bookshelf from my garage up one flight of stairs. The bookshelf is disassembled. Should take under an hour with the right help!", category: "Moving", urgency: "low", location: "Walnut Street", createdBy: "currentUser", acceptedBy: null, status: "open", createdAt: "2024-03-12T07:00:00Z", completedAt: null, images: [], rating: null, ratingComment: null },
  { id: "t8", title: "Childcare for 3 hours Saturday morning", description: "Looking for a responsible person to watch my two kids (ages 5 and 7) this Saturday from 9am to noon while my husband and I go to a doctor's appointment. Kids are well-behaved and love crafts.", category: "Childcare", urgency: "high", location: "Maple Street", createdBy: "u7", acceptedBy: null, status: "open", createdAt: "2024-03-11T20:00:00Z", completedAt: null, images: [], rating: null, ratingComment: null },
  { id: "t9", title: "Plant my spring vegetable garden", description: "I have seeds, soil, and raised beds ready but my back has been acting up. Need help planting tomatoes, cucumbers, and herbs. Should take about 2-3 hours. I'll provide lemonade!", category: "Yard Work", urgency: "low", location: "Oak Avenue", createdBy: "u2", acceptedBy: "u3", status: "completed", createdAt: "2024-03-03T09:00:00Z", completedAt: "2024-03-06T15:00:00Z", images: [], rating: 5, ratingComment: "Sofia did an amazing job and even brought extra seeds! Garden looks beautiful." },
  { id: "t10", title: "Someone to talk to — feeling lonely", description: "I'm a widow living alone and sometimes the days get very long. Would love someone to come for tea and a chat, or maybe a short walk in the park. Any day works. I make great cookies!", category: "Other", urgency: "low", location: "Pine Court", createdBy: "u3", acceptedBy: "u1", status: "completed", createdAt: "2024-02-28T14:00:00Z", completedAt: "2024-03-01T17:00:00Z", images: [], rating: 5, ratingComment: "Maya is such a warm soul. We're now meeting weekly for tea. Truly grateful." },
  { id: "t11", title: "Cook a meal for a family in need", description: "A family on our street just had a baby and also dealing with illness. Looking for someone who can cook a simple home-cooked meal (any cuisine) and drop it off. Dietary note: no pork.", category: "Cooking", urgency: "medium", location: "Cedar Drive", createdBy: "u6", acceptedBy: null, status: "open", createdAt: "2024-03-12T11:00:00Z", completedAt: null, images: [], rating: null, ratingComment: null },
  { id: "t12", title: "Jump start my car battery", description: "Car battery died in my driveway this morning. I have jumper cables but need someone with a working car to come give me a jump start. Should take 10 minutes max!", category: "Transport", urgency: "high", location: "Birch Lane", createdBy: "u5", acceptedBy: "u6", status: "active", createdAt: "2024-03-12T07:30:00Z", completedAt: null, images: [], rating: null, ratingComment: null },
];

const MESSAGES = [
  { id: "m1", conversationId: "conv1", senderId: "u1", receiverId: "currentUser", content: "Hi Alex! I saw your bookshelf post. I can help this weekend if you're still looking!", createdAt: "2024-03-12T10:00:00Z", read: false },
  { id: "m2", conversationId: "conv1", senderId: "currentUser", receiverId: "u1", content: "That would be amazing Maya! Are you free Saturday morning around 10am?", createdAt: "2024-03-12T10:05:00Z", read: true },
  { id: "m3", conversationId: "conv1", senderId: "u1", receiverId: "currentUser", content: "Saturday 10am works perfectly! Should I bring anyone else? It might be heavy.", createdAt: "2024-03-12T10:08:00Z", read: false },
  { id: "m4", conversationId: "conv2", senderId: "u3", receiverId: "currentUser", content: "Alex, welcome to the neighborhood! Let me know if you ever need anything 😊", createdAt: "2024-03-10T15:00:00Z", read: true },
  { id: "m5", conversationId: "conv2", senderId: "currentUser", receiverId: "u3", content: "Thank you Sofia! This community is so warm. Glad to be here!", createdAt: "2024-03-10T15:30:00Z", read: true },
  { id: "m6", conversationId: "conv3", senderId: "u2", receiverId: "currentUser", content: "Hey, I saw you offer tech help. My dad's laptop is giving me trouble too — any chance you know Windows 11?", createdAt: "2024-03-11T09:00:00Z", read: false },
];

const REVIEWS = [
  { id: "r1", taskId: "t3", reviewerId: "u3", reviewedId: "u4", rating: 5, comment: "Tom was amazing! Fixed it in 20 minutes and wouldn't accept any payment. True community hero!", createdAt: "2024-03-05T17:00:00Z" },
  { id: "r2", taskId: "t6", reviewerId: "u4", reviewedId: "u1", rating: 5, comment: "Maya is an incredible tutor. My daughter went from failing to loving math!", createdAt: "2024-03-08T19:00:00Z" },
  { id: "r3", taskId: "t9", reviewerId: "u2", reviewedId: "u3", rating: 5, comment: "Sofia did an amazing job and even brought extra seeds! Garden looks beautiful.", createdAt: "2024-03-06T16:00:00Z" },
  { id: "r4", taskId: "t10", reviewerId: "u3", reviewedId: "u1", rating: 5, comment: "Maya is such a warm soul. We're now meeting weekly for tea. Truly grateful.", createdAt: "2024-03-01T18:00:00Z" },
];

// ─── TRUST SYSTEM ─────────────────────────────────────────────────────────────

const TRUST_LEVELS = [
  { name: "Newcomer", min: 0, max: 199, color: "#9CA3AF", bg: "#F3F4F6", icon: "🌱" },
  { name: "Helper", min: 200, max: 499, color: "#F59E0B", bg: "#FEF3C7", icon: "⭐" },
  { name: "Trusted", min: 500, max: 749, color: "#3B82F6", bg: "#DBEAFE", icon: "🛡️" },
  { name: "Champion", min: 750, max: 999, color: "#8B5CF6", bg: "#EDE9FE", icon: "🏆" },
  { name: "Legend", min: 1000, max: 9999, color: "#E85D26", bg: "#FEE2E2", icon: "👑" },
];

function getTrustLevel(score) {
  return TRUST_LEVELS.find(l => score >= l.min && score <= l.max) || TRUST_LEVELS[0];
}

function getTrustProgress(score) {
  const level = getTrustLevel(score);
  const range = level.max - level.min;
  return Math.min(100, Math.round(((score - level.min) / range) * 100));
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr)) / 1000;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function getUser(id) { return USERS.find(u => u.id === id); }

const URGENCY_CONFIG = {
  high: { label: "Urgent", color: "#EF4444", bg: "#FEE2E2", textColor: "#991B1B" },
  medium: { label: "Soon", color: "#F59E0B", bg: "#FEF3C7", textColor: "#92400E" },
  low: { label: "Flexible", color: "#10B981", bg: "#D1FAE5", textColor: "#065F46" },
};

const STATUS_CONFIG = {
  open: { label: "Open", color: "#3B82F6", bg: "#DBEAFE" },
  active: { label: "In Progress", color: "#8B5CF6", bg: "#EDE9FE" },
  completed: { label: "Completed", color: "#10B981", bg: "#D1FAE5" },
};

const CATEGORY_ICONS = {
  Groceries: ShoppingCart, "Tech Help": Wrench, Transport: Car, "Yard Work": Package,
  Childcare: Smile, Eldercare: Heart, Moving: Package, "Pet Care": Heart,
  Cooking: Package, Repairs: Wrench, Tutoring: BookOpen, Other: Star,
};

const PROFANITY_LIST = ["idiot", "stupid", "hate", "damn", "hell", "ass", "crap"];
function filterMessage(msg) {
  let filtered = msg;
  PROFANITY_LIST.forEach(word => {
    filtered = filtered.replace(new RegExp(word, "gi"), "*".repeat(word.length));
  });
  return filtered;
}

const CORAL = "#E85D26";
const CORAL_LIGHT = "#FEF0EB";
const CORAL_DARK = "#C04A1A";

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function UserAvatar({ user, size = 40, showLevel = false }) {
  const level = getTrustLevel(user.trustScore);
  const colors = [
    ["#FDE68A", "#92400E"], ["#BBF7D0", "#065F46"], ["#BFDBFE", "#1E40AF"],
    ["#DDD6FE", "#4C1D95"], ["#FECACA", "#991B1B"], ["#FED7AA", "#9A3412"],
  ];
  const idx = user.id.charCodeAt(user.id.length - 1) % colors.length;
  const [bg, text] = colors[idx];
  return (
    <div style={{ position: "relative", display: "inline-flex" }}>
      <div style={{ width: size, height: size, borderRadius: "50%", background: bg, color: text, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: size * 0.38, fontFamily: "Georgia, serif", flexShrink: 0, border: "2px solid white" }}>
        {user.avatar}
      </div>
      {showLevel && (
        <div style={{ position: "absolute", bottom: -2, right: -2, fontSize: 12, lineHeight: 1 }}>{level.icon}</div>
      )}
    </div>
  );
}

function TrustBadge({ level, size = "sm" }) {
  const lv = typeof level === "string" ? TRUST_LEVELS.find(l => l.name === level) : getTrustLevel(level);
  if (!lv) return null;
  const pad = size === "sm" ? "2px 8px" : "4px 12px";
  const fs = size === "sm" ? 11 : 13;
  return (
    <span style={{ background: lv.bg, color: lv.color, padding: pad, borderRadius: 20, fontSize: fs, fontWeight: 700, letterSpacing: "0.03em" }}>
      {lv.icon} {lv.name}
    </span>
  );
}

function CategoryBadge({ category }) {
  const Icon = CATEGORY_ICONS[category] || Star;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#F5F0EB", color: "#78350F", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
      <Icon size={11} />
      {category}
    </span>
  );
}

function UrgencyBadge({ urgency }) {
  const cfg = URGENCY_CONFIG[urgency];
  if (!cfg) return null;
  return (
    <span style={{ background: cfg.bg, color: cfg.textColor, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>
      {urgency === "high" && "⚡ "}{cfg.label}
    </span>
  );
}

function HeartRating({ rating, onRate, size = 18 }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <Heart
          key={n}
          size={size}
          fill={(hovered || rating || 0) >= n ? CORAL : "none"}
          color={(hovered || rating || 0) >= n ? CORAL : "#D1D5DB"}
          style={{ cursor: onRate ? "pointer" : "default", transition: "all 0.15s" }}
          onMouseEnter={() => onRate && setHovered(n)}
          onMouseLeave={() => onRate && setHovered(0)}
          onClick={() => onRate && onRate(n)}
        />
      ))}
    </div>
  );
}

function TrustCard({ user }) {
  const level = getTrustLevel(user.trustScore);
  const nextLevel = TRUST_LEVELS[TRUST_LEVELS.indexOf(level) + 1];
  const progress = getTrustProgress(user.trustScore);
  return (
    <div style={{ background: "white", borderRadius: 16, padding: "20px", border: "1px solid #F0E8E2", marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <div>
          <p style={{ fontSize: 13, color: "#9CA3AF", margin: "0 0 4px" }}>Trust Score</p>
          <p style={{ fontSize: 28, fontWeight: 800, color: "#1F2937", margin: 0, fontFamily: "Georgia, serif" }}>{user.trustScore}</p>
        </div>
        <TrustBadge level={level.name} size="lg" />
      </div>
      <div style={{ background: "#F5F0EB", borderRadius: 99, height: 8, overflow: "hidden", marginBottom: 8 }}>
        <div style={{ width: `${progress}%`, height: "100%", background: `linear-gradient(90deg, ${CORAL}, #F97316)`, borderRadius: 99, transition: "width 0.6s ease" }} />
      </div>
      {nextLevel && (
        <p style={{ fontSize: 12, color: "#9CA3AF", margin: 0 }}>
          {nextLevel.min - user.trustScore} pts to <strong>{nextLevel.name}</strong>
        </p>
      )}
    </div>
  );
}

function TaskCard({ task, onClick }) {
  const creator = getUser(task.createdBy);
  const status = STATUS_CONFIG[task.status];
  if (!creator) return null;
  return (
    <div
      onClick={() => onClick(task)}
      style={{ background: "white", borderRadius: 16, padding: "16px", marginBottom: 12, border: "1px solid #F0E8E2", cursor: "pointer", transition: "transform 0.15s, box-shadow 0.15s" }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(232,93,38,0.12)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
        <div style={{ flex: 1, marginRight: 8 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1F2937", margin: "0 0 6px", lineHeight: 1.3 }}>{task.title}</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            <CategoryBadge category={task.category} />
            <UrgencyBadge urgency={task.urgency} />
          </div>
        </div>
        <span style={{ background: status.bg, color: status.color, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{status.label}</span>
      </div>
      <p style={{ fontSize: 13, color: "#6B7280", margin: "8px 0", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{task.description}</p>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <UserAvatar user={creator} size={28} showLevel />
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: "#374151", margin: 0 }}>{creator.name}</p>
            <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>
              <MapPin size={10} style={{ display: "inline", marginRight: 2 }} />
              {task.location}
            </p>
          </div>
        </div>
        <span style={{ fontSize: 11, color: "#9CA3AF" }}>
          <Clock size={10} style={{ display: "inline", marginRight: 2 }} />
          {timeAgo(task.createdAt)}
        </span>
      </div>
      {task.status === "completed" && task.rating && (
        <div style={{ borderTop: "1px solid #F5F0EB", marginTop: 10, paddingTop: 10, display: "flex", alignItems: "center", gap: 6 }}>
          <HeartRating rating={task.rating} size={14} />
          <p style={{ fontSize: 11, color: "#6B7280", margin: 0, fontStyle: "italic" }}>"{task.ratingComment?.slice(0, 50)}…"</p>
        </div>
      )}
    </div>
  );
}

function EmptyState({ icon: Icon, title, subtitle, action }) {
  return (
    <div style={{ textAlign: "center", padding: "60px 20px" }}>
      <div style={{ width: 80, height: 80, background: CORAL_LIGHT, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
        <Icon size={36} color={CORAL} />
      </div>
      <h3 style={{ fontSize: 18, fontWeight: 700, color: "#1F2937", marginBottom: 8 }}>{title}</h3>
      <p style={{ fontSize: 14, color: "#9CA3AF", marginBottom: 20 }}>{subtitle}</p>
      {action}
    </div>
  );
}

function StatsBar({ user }) {
  const stats = [
    { label: "Helped", value: user.completedTasks, icon: CheckCircle },
    { label: "Posted", value: user.requestedTasks, icon: Plus },
    { label: "Rating", value: user.averageRating.toFixed(1), icon: Heart },
    { label: "Badges", value: user.badges.length, icon: Award },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 16 }}>
      {stats.map(s => (
        <div key={s.label} style={{ background: "white", borderRadius: 12, padding: "12px 8px", textAlign: "center", border: "1px solid #F0E8E2" }}>
          <s.icon size={16} color={CORAL} style={{ marginBottom: 4 }} />
          <p style={{ fontSize: 18, fontWeight: 800, color: "#1F2937", margin: "2px 0", fontFamily: "Georgia, serif" }}>{s.value}</p>
          <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>{s.label}</p>
        </div>
      ))}
    </div>
  );
}

function ReportDialog({ reportedUser, onClose }) {
  const reasons = ["Harassment", "Spam", "Unsafe behavior", "Scam", "Inappropriate messages", "Other"];
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  if (submitted) return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999, padding: 20 }}>
      <div style={{ background: "white", borderRadius: 20, padding: 32, textAlign: "center", maxWidth: 320, width: "100%" }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
        <h3 style={{ margin: "0 0 8px", fontWeight: 700 }}>Report Submitted</h3>
        <p style={{ color: "#6B7280", fontSize: 14, marginBottom: 20 }}>We'll review your report within 24 hours. Thank you for keeping our community safe.</p>
        <button onClick={onClose} style={{ background: CORAL, color: "white", border: "none", borderRadius: 12, padding: "12px 24px", fontWeight: 700, cursor: "pointer", width: "100%" }}>Done</button>
      </div>
    </div>
  );
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999, padding: 20 }}>
      <div style={{ background: "white", borderRadius: 20, padding: 24, maxWidth: 360, width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontWeight: 700, color: "#1F2937" }}>Report {reportedUser?.name}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><X size={20} color="#9CA3AF" /></button>
        </div>
        <p style={{ fontSize: 13, color: "#6B7280", marginBottom: 16 }}>Help keep HelpNear safe. Reports are confidential.</p>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Reason</label>
        <select value={reason} onChange={e => setReason(e.target.value)} style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid #E5E7EB", marginBottom: 14, fontSize: 14 }}>
          <option value="">Select a reason…</option>
          {reasons.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
        <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Additional details (optional)</label>
        <textarea value={details} onChange={e => setDetails(e.target.value)} placeholder="Describe what happened…" style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px solid #E5E7EB", fontSize: 14, minHeight: 80, resize: "vertical", boxSizing: "border-box" }} />
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <button onClick={onClose} style={{ flex: 1, padding: "12px", borderRadius: 12, border: "1.5px solid #E5E7EB", background: "white", cursor: "pointer", fontWeight: 600, color: "#374151" }}>Cancel</button>
          <button onClick={() => reason && setSubmitted(true)} style={{ flex: 1, padding: "12px", borderRadius: 12, border: "none", background: reason ? "#EF4444" : "#E5E7EB", color: reason ? "white" : "#9CA3AF", cursor: reason ? "pointer" : "not-allowed", fontWeight: 700 }}>Submit Report</button>
        </div>
      </div>
    </div>
  );
}

// ─── PAGES ───────────────────────────────────────────────────────────────────

function HomePage({ onTaskClick, onNewRequest }) {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [filterUrgency, setFilterUrgency] = useState("All");
  const [filterStatus, setFilterStatus] = useState("open");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = HELP_REQUESTS.filter(t => {
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === "All" || t.category === filterCat;
    const matchUrgency = filterUrgency === "All" || t.urgency === filterUrgency;
    const matchStatus = filterStatus === "all" || t.status === filterStatus;
    return matchSearch && matchCat && matchUrgency && matchStatus;
  });

  return (
    <div>
      {/* Hero */}
      <div style={{ background: `linear-gradient(135deg, ${CORAL} 0%, #F97316 100%)`, padding: "24px 20px 28px", marginBottom: -8 }}>
        <p style={{ color: "rgba(255,255,255,0.85)", fontSize: 14, margin: "0 0 4px" }}>Good morning 👋</p>
        <h1 style={{ color: "white", fontSize: 24, fontWeight: 800, margin: "0 0 16px", fontFamily: "Georgia, serif" }}>Help someone today</h1>
        <div style={{ position: "relative" }}>
          <Search size={16} color="#9CA3AF" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks nearby…" style={{ width: "100%", padding: "12px 12px 12px 36px", borderRadius: 12, border: "none", fontSize: 14, boxSizing: "border-box", boxShadow: "0 4px 16px rgba(0,0,0,0.15)" }} />
        </div>
      </div>

      <div style={{ padding: "16px 20px 100px" }}>
        {/* Quick status tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 16, overflowX: "auto", paddingBottom: 2 }}>
          {[["open", "Open"], ["active", "Active"], ["all", "All"]].map(([val, label]) => (
            <button key={val} onClick={() => setFilterStatus(val)} style={{ padding: "8px 18px", borderRadius: 99, border: `1.5px solid ${filterStatus === val ? CORAL : "#E5E7EB"}`, background: filterStatus === val ? CORAL : "white", color: filterStatus === val ? "white" : "#6B7280", fontWeight: 600, fontSize: 13, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}>
              {label}
            </button>
          ))}
          <button onClick={() => setShowFilters(!showFilters)} style={{ padding: "8px 14px", borderRadius: 99, border: "1.5px solid #E5E7EB", background: showFilters ? "#F5F0EB" : "white", color: "#6B7280", fontWeight: 600, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
            <Filter size={13} /> Filters
          </button>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div style={{ background: "white", borderRadius: 14, padding: 16, marginBottom: 16, border: "1px solid #F0E8E2" }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#374151", margin: "0 0 10px" }}>Category</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
              {["All", ...CATEGORIES].map(c => (
                <button key={c} onClick={() => setFilterCat(c)} style={{ padding: "5px 12px", borderRadius: 99, border: `1.5px solid ${filterCat === c ? CORAL : "#E5E7EB"}`, background: filterCat === c ? CORAL_LIGHT : "white", color: filterCat === c ? CORAL_DARK : "#6B7280", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{c}</button>
              ))}
            </div>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#374151", margin: "0 0 10px" }}>Urgency</p>
            <div style={{ display: "flex", gap: 6 }}>
              {["All", "high", "medium", "low"].map(u => (
                <button key={u} onClick={() => setFilterUrgency(u)} style={{ padding: "5px 12px", borderRadius: 99, border: `1.5px solid ${filterUrgency === u ? CORAL : "#E5E7EB"}`, background: filterUrgency === u ? CORAL_LIGHT : "white", color: filterUrgency === u ? CORAL_DARK : "#6B7280", fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>{u === "All" ? "All" : URGENCY_CONFIG[u]?.label}</button>
              ))}
            </div>
          </div>
        )}

        {/* Stats row */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          <div style={{ flex: 1, background: CORAL_LIGHT, borderRadius: 12, padding: "12px", textAlign: "center" }}>
            <p style={{ fontSize: 20, fontWeight: 800, color: CORAL, margin: 0, fontFamily: "Georgia, serif" }}>{HELP_REQUESTS.filter(t => t.status === "open").length}</p>
            <p style={{ fontSize: 11, color: CORAL_DARK, margin: 0, fontWeight: 600 }}>Open requests</p>
          </div>
          <div style={{ flex: 1, background: "#F0FDF4", borderRadius: 12, padding: "12px", textAlign: "center" }}>
            <p style={{ fontSize: 20, fontWeight: 800, color: "#10B981", margin: 0, fontFamily: "Georgia, serif" }}>{HELP_REQUESTS.filter(t => t.status === "completed").length}</p>
            <p style={{ fontSize: 11, color: "#065F46", margin: 0, fontWeight: 600 }}>Tasks done</p>
          </div>
          <div style={{ flex: 1, background: "#F5F3FF", borderRadius: 12, padding: "12px", textAlign: "center" }}>
            <p style={{ fontSize: 20, fontWeight: 800, color: "#8B5CF6", margin: 0, fontFamily: "Georgia, serif" }}>{USERS.length}</p>
            <p style={{ fontSize: 11, color: "#4C1D95", margin: 0, fontWeight: 600 }}>Volunteers</p>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState icon={Search} title="No tasks found" subtitle="Try adjusting your search or filters" action={
            <button onClick={() => { setSearch(""); setFilterCat("All"); setFilterUrgency("All"); }} style={{ background: CORAL, color: "white", border: "none", borderRadius: 12, padding: "12px 24px", fontWeight: 700, cursor: "pointer" }}>Clear filters</button>
          } />
        ) : (
          filtered.map(t => <TaskCard key={t.id} task={t} onClick={onTaskClick} />)
        )}
      </div>

      <button
        onClick={onNewRequest}
        style={{ position: "fixed", bottom: 80, right: 20, width: 56, height: 56, borderRadius: "50%", background: `linear-gradient(135deg, ${CORAL}, #F97316)`, color: "white", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 16px rgba(232,93,38,0.4)", zIndex: 50 }}
      >
        <Plus size={24} />
      </button>
    </div>
  );
}

function TaskDetailPage({ task, onBack, onNavigate }) {
  const [showReport, setShowReport] = useState(false);
  const [rating, setRating] = useState(task.rating || 0);
  const [ratingComment, setRatingComment] = useState("");
  const [rated, setRated] = useState(!!task.rating);
  const creator = getUser(task.createdBy);
  const volunteer = task.acceptedBy ? getUser(task.acceptedBy) : null;
  const currentUser = getUser("currentUser");
  const isCreator = task.createdBy === "currentUser";
  const isVolunteer = task.acceptedBy === "currentUser";
  const status = STATUS_CONFIG[task.status];

  const steps = [
    { label: "Posted", done: true },
    { label: "Accepted", done: task.status !== "open" },
    { label: "In Progress", done: task.status === "active" || task.status === "completed" },
    { label: "Completed", done: task.status === "completed" },
  ];

  return (
    <div style={{ padding: "0 0 100px" }}>
      {showReport && <ReportDialog reportedUser={isCreator ? volunteer : creator} onClose={() => setShowReport(false)} />}

      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${CORAL}, #F97316)`, padding: "20px 20px 32px" }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 10, padding: "8px 12px", color: "white", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, marginBottom: 16, fontSize: 14, fontWeight: 600 }}>
          <ArrowLeft size={16} /> Back
        </button>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
          <CategoryBadge category={task.category} />
          <UrgencyBadge urgency={task.urgency} />
        </div>
        <h1 style={{ color: "white", fontSize: 22, fontWeight: 800, margin: "8px 0 0", fontFamily: "Georgia, serif", lineHeight: 1.3 }}>{task.title}</h1>
      </div>

      <div style={{ padding: "0 20px", marginTop: -16 }}>
        {/* Status card */}
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 16, border: "1px solid #F0E8E2" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#374151" }}>Status</span>
            <span style={{ background: status.bg, color: status.color, padding: "4px 14px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{status.label}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", position: "relative" }}>
            <div style={{ position: "absolute", top: 10, left: "12%", right: "12%", height: 2, background: "#F0E8E2", zIndex: 0 }} />
            {steps.map((s, i) => (
              <div key={s.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", zIndex: 1, flex: 1 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: s.done ? CORAL : "#F0E8E2", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 6 }}>
                  {s.done && <Check size={11} color="white" />}
                </div>
                <p style={{ fontSize: 10, color: s.done ? CORAL_DARK : "#9CA3AF", margin: 0, fontWeight: s.done ? 700 : 400, textAlign: "center" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 16, border: "1px solid #F0E8E2" }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 8 }}>Description</p>
          <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.6, margin: 0 }}>{task.description}</p>
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 12, color: "#9CA3AF", fontSize: 13 }}>
            <MapPin size={13} /> {task.location} · <Clock size={13} style={{ marginLeft: 4 }} /> {timeAgo(task.createdAt)}
          </div>
        </div>

        {/* People */}
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 16, border: "1px solid #F0E8E2" }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 12 }}>People</p>
          {[{ label: "Requested by", user: creator }, { label: "Volunteer", user: volunteer }].map(({ label, user }) => user ? (
            <div key={label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <UserAvatar user={user} size={40} showLevel />
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "#1F2937", margin: 0 }}>{user.name}</p>
                  <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>{label} · {user.location}</p>
                </div>
              </div>
              <TrustBadge level={user.trustLevel} />
            </div>
          ) : (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <User size={18} color="#D1D5DB" />
              </div>
              <div>
                <p style={{ fontSize: 14, fontWeight: 600, color: "#9CA3AF", margin: 0 }}>No volunteer yet</p>
                <p style={{ fontSize: 11, color: "#9CA3AF", margin: 0 }}>{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Rating */}
        {task.status === "completed" && isCreator && !rated && (
          <div style={{ background: CORAL_LIGHT, borderRadius: 16, padding: 16, marginBottom: 16, border: `1.5px solid ${CORAL}` }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: CORAL_DARK, marginBottom: 8 }}>Rate your volunteer</p>
            <HeartRating rating={rating} onRate={setRating} size={28} />
            <textarea value={ratingComment} onChange={e => setRatingComment(e.target.value)} placeholder="Leave a kind review…" style={{ width: "100%", marginTop: 12, padding: "10px 12px", borderRadius: 10, border: "1.5px solid #F0C9B6", fontSize: 14, resize: "none", boxSizing: "border-box", background: "white" }} rows={2} />
            <button onClick={() => rating > 0 && setRated(true)} style={{ marginTop: 10, background: rating > 0 ? CORAL : "#E5E7EB", color: rating > 0 ? "white" : "#9CA3AF", border: "none", borderRadius: 12, padding: "12px 0", fontWeight: 700, width: "100%", cursor: rating > 0 ? "pointer" : "not-allowed", fontSize: 15 }}>Submit Rating</button>
          </div>
        )}

        {rated && task.status === "completed" && (
          <div style={{ background: "#F0FDF4", borderRadius: 16, padding: 16, marginBottom: 16, border: "1.5px solid #10B981", textAlign: "center" }}>
            <p style={{ fontSize: 16, fontWeight: 700, color: "#065F46", marginBottom: 4 }}>⭐ Review submitted!</p>
            <HeartRating rating={rating} size={20} />
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {task.status === "open" && !isCreator && (
            <button style={{ background: `linear-gradient(135deg, ${CORAL}, #F97316)`, color: "white", border: "none", borderRadius: 14, padding: "16px", fontWeight: 700, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <Heart size={18} fill="white" /> Accept This Task
            </button>
          )}
          {(task.status === "active" && (isCreator || isVolunteer)) && (
            <button style={{ background: "#10B981", color: "white", border: "none", borderRadius: 14, padding: "16px", fontWeight: 700, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <CheckCircle size={18} /> Mark as Completed
            </button>
          )}
          <button onClick={() => onNavigate("messages")} style={{ background: "white", color: "#374151", border: "1.5px solid #E5E7EB", borderRadius: 14, padding: "14px", fontWeight: 700, fontSize: 15, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <MessageCircle size={18} color={CORAL} /> Message {isCreator ? "Volunteer" : "Requester"}
          </button>
          <button onClick={() => setShowReport(true)} style={{ background: "none", color: "#9CA3AF", border: "none", padding: "10px", fontWeight: 600, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <Flag size={14} /> Report User
          </button>
        </div>
      </div>
    </div>
  );
}

function NewRequestPage({ onBack }) {
  const [form, setForm] = useState({ title: "", description: "", category: "", urgency: "medium", location: "" });
  const [submitted, setSubmitted] = useState(false);
  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  if (submitted) return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "80vh", padding: 32, textAlign: "center" }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
      <h2 style={{ fontSize: 24, fontWeight: 800, color: "#1F2937", marginBottom: 8, fontFamily: "Georgia, serif" }}>Request Posted!</h2>
      <p style={{ color: "#6B7280", fontSize: 15, marginBottom: 24 }}>Your neighbors have been notified. Someone will reach out soon.</p>
      <button onClick={onBack} style={{ background: CORAL, color: "white", border: "none", borderRadius: 14, padding: "14px 32px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>Back to Feed</button>
    </div>
  );

  const isValid = form.title && form.description && form.category && form.location;

  return (
    <div style={{ padding: "0 0 100px" }}>
      <div style={{ background: `linear-gradient(135deg, ${CORAL}, #F97316)`, padding: "20px 20px 28px" }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 10, padding: "8px 12px", color: "white", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, marginBottom: 16, fontSize: 14, fontWeight: 600 }}>
          <ArrowLeft size={16} /> Back
        </button>
        <h1 style={{ color: "white", fontSize: 22, fontWeight: 800, margin: 0, fontFamily: "Georgia, serif" }}>Post a Help Request</h1>
        <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 14, margin: "4px 0 0" }}>Your community is here for you 💛</p>
      </div>

      <div style={{ padding: "20px" }}>
        {[
          { key: "title", label: "What do you need help with?", placeholder: "e.g. Grocery run, ride to appointment…", type: "input" },
          { key: "description", label: "Tell us more", placeholder: "Describe what you need, any timing, special notes…", type: "textarea" },
          { key: "location", label: "Your location / street", placeholder: "e.g. Maple Street, near downtown park", type: "input" },
        ].map(({ key, label, placeholder, type }) => (
          <div key={key} style={{ marginBottom: 18 }}>
            <label style={{ fontSize: 14, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 }}>{label}</label>
            {type === "input" ? (
              <input value={form[key]} onChange={e => update(key, e.target.value)} placeholder={placeholder} style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: "1.5px solid #E5E7EB", fontSize: 14, boxSizing: "border-box" }} />
            ) : (
              <textarea value={form[key]} onChange={e => update(key, e.target.value)} placeholder={placeholder} style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: "1.5px solid #E5E7EB", fontSize: 14, boxSizing: "border-box", minHeight: 100, resize: "vertical" }} />
            )}
          </div>
        ))}

        <div style={{ marginBottom: 18 }}>
          <label style={{ fontSize: 14, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 }}>Category</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => update("category", c)} style={{ padding: "8px 14px", borderRadius: 99, border: `1.5px solid ${form.category === c ? CORAL : "#E5E7EB"}`, background: form.category === c ? CORAL_LIGHT : "white", color: form.category === c ? CORAL_DARK : "#6B7280", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{c}</button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ fontSize: 14, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 }}>Urgency</label>
          <div style={{ display: "flex", gap: 8 }}>
            {[["high", "⚡ Urgent"], ["medium", "🕐 Soon"], ["low", "🌿 Flexible"]].map(([val, label]) => (
              <button key={val} onClick={() => update("urgency", val)} style={{ flex: 1, padding: "10px 8px", borderRadius: 12, border: `1.5px solid ${form.urgency === val ? URGENCY_CONFIG[val].color : "#E5E7EB"}`, background: form.urgency === val ? URGENCY_CONFIG[val].bg : "white", color: form.urgency === val ? URGENCY_CONFIG[val].textColor : "#6B7280", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{label}</button>
            ))}
          </div>
        </div>

        <button
          onClick={() => isValid && setSubmitted(true)}
          style={{ width: "100%", background: isValid ? `linear-gradient(135deg, ${CORAL}, #F97316)` : "#E5E7EB", color: isValid ? "white" : "#9CA3AF", border: "none", borderRadius: 14, padding: "16px", fontWeight: 700, fontSize: 16, cursor: isValid ? "pointer" : "not-allowed" }}
        >
          Post Request 💛
        </button>
      </div>
    </div>
  );
}

function MyTasksPage({ onTaskClick }) {
  const currentUser = getUser("currentUser");
  const [tab, setTab] = useState("accepted");
  const myAccepted = HELP_REQUESTS.filter(t => t.acceptedBy === "currentUser");
  const myPosted = HELP_REQUESTS.filter(t => t.createdBy === "currentUser");
  const myCompleted = HELP_REQUESTS.filter(t => (t.createdBy === "currentUser" || t.acceptedBy === "currentUser") && t.status === "completed");
  const tabs = [
    { id: "accepted", label: "Helping", tasks: myAccepted },
    { id: "posted", label: "My Requests", tasks: myPosted },
    { id: "completed", label: "Done", tasks: myCompleted },
  ];

  return (
    <div style={{ padding: "20px 20px 100px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1F2937", margin: "0 0 4px", fontFamily: "Georgia, serif" }}>My Tasks</h1>
      <p style={{ color: "#9CA3AF", fontSize: 14, margin: "0 0 16px" }}>Track your impact in the community</p>

      <TrustCard user={currentUser} />
      <StatsBar user={currentUser} />

      {/* Badges */}
      {currentUser.badges.length > 0 && (
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 16, border: "1px solid #F0E8E2" }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: "#374151", marginBottom: 10 }}>🏅 Badges earned</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {currentUser.badges.map(b => (
              <span key={b} style={{ background: CORAL_LIGHT, color: CORAL_DARK, padding: "4px 12px", borderRadius: 99, fontSize: 12, fontWeight: 700 }}>🌟 {b}</span>
            ))}
          </div>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, background: "#F5F0EB", borderRadius: 12, padding: 4, marginBottom: 16 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ flex: 1, padding: "8px 0", borderRadius: 10, border: "none", background: tab === t.id ? "white" : "transparent", color: tab === t.id ? CORAL : "#9CA3AF", fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all 0.2s" }}>
            {t.label}
            <span style={{ marginLeft: 4, background: tab === t.id ? CORAL_LIGHT : "transparent", color: CORAL, borderRadius: 99, fontSize: 11, padding: "1px 6px" }}>{tabs.find(x => x.id === t.id)?.tasks.length}</span>
          </button>
        ))}
      </div>

      {(tabs.find(t => t.id === tab)?.tasks.length === 0) ? (
        <EmptyState icon={tab === "accepted" ? Heart : Plus} title={tab === "accepted" ? "No tasks accepted yet" : tab === "posted" ? "No requests posted" : "No completed tasks yet"} subtitle="Start helping or post your first request!" />
      ) : (
        tabs.find(t => t.id === tab)?.tasks.map(t => <TaskCard key={t.id} task={t} onClick={onTaskClick} />)
      )}
    </div>
  );
}

function MessageThread({ conversation, onBack }) {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState(conversation.messages);
  const otherUser = conversation.otherUser;
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = () => {
    if (!msg.trim()) return;
    const filtered = filterMessage(msg);
    setMessages(prev => [...prev, { id: `new_${Date.now()}`, senderId: "currentUser", content: filtered, createdAt: new Date().toISOString(), read: true }]);
    setMsg("");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 60px)" }}>
      {/* Header */}
      <div style={{ background: "white", padding: "16px 20px", borderBottom: "1px solid #F0E8E2", display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}><ArrowLeft size={20} color="#374151" /></button>
        <UserAvatar user={otherUser} size={36} showLevel />
        <div>
          <p style={{ fontSize: 15, fontWeight: 700, color: "#1F2937", margin: 0 }}>{otherUser.name}</p>
          <TrustBadge level={otherUser.trustLevel} />
        </div>
      </div>
      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", background: "#FDF8F5" }}>
        {messages.map(m => {
          const isMe = m.senderId === "currentUser";
          return (
            <div key={m.id} style={{ display: "flex", justifyContent: isMe ? "flex-end" : "flex-start", marginBottom: 10 }}>
              {!isMe && <UserAvatar user={otherUser} size={28} style={{ marginRight: 8 }} />}
              <div style={{ maxWidth: "75%", background: isMe ? CORAL : "white", color: isMe ? "white" : "#1F2937", padding: "10px 14px", borderRadius: isMe ? "16px 16px 4px 16px" : "16px 16px 16px 4px", fontSize: 14, lineHeight: 1.5, border: isMe ? "none" : "1px solid #F0E8E2" }}>
                {m.content}
                <p style={{ fontSize: 10, color: isMe ? "rgba(255,255,255,0.7)" : "#9CA3AF", margin: "4px 0 0", textAlign: "right" }}>{timeAgo(m.createdAt)}</p>
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>
      {/* Input */}
      <div style={{ background: "white", padding: "12px 16px", borderTop: "1px solid #F0E8E2", display: "flex", gap: 10, alignItems: "flex-end", flexShrink: 0, paddingBottom: 20 }}>
        <input value={msg} onChange={e => setMsg(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Message…" style={{ flex: 1, padding: "10px 14px", borderRadius: 22, border: "1.5px solid #E5E7EB", fontSize: 14 }} />
        <button onClick={send} style={{ width: 42, height: 42, borderRadius: "50%", background: msg.trim() ? CORAL : "#E5E7EB", border: "none", cursor: msg.trim() ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Send size={18} color={msg.trim() ? "white" : "#9CA3AF"} />
        </button>
      </div>
    </div>
  );
}

function MessagesPage() {
  const [activeConv, setActiveConv] = useState(null);

  const conversations = [
    { id: "conv1", otherUser: getUser("u1"), messages: MESSAGES.filter(m => m.conversationId === "conv1"), lastMessage: MESSAGES.filter(m => m.conversationId === "conv1").slice(-1)[0] },
    { id: "conv2", otherUser: getUser("u3"), messages: MESSAGES.filter(m => m.conversationId === "conv2"), lastMessage: MESSAGES.filter(m => m.conversationId === "conv2").slice(-1)[0] },
    { id: "conv3", otherUser: getUser("u2"), messages: MESSAGES.filter(m => m.conversationId === "conv3"), lastMessage: MESSAGES.filter(m => m.conversationId === "conv3").slice(-1)[0] },
  ];

  const unread = (conv) => conv.messages.filter(m => !m.read && m.senderId !== "currentUser").length;

  if (activeConv) return <MessageThread conversation={activeConv} onBack={() => setActiveConv(null)} />;

  return (
    <div style={{ padding: "20px 20px 100px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: "#1F2937", margin: "0 0 4px", fontFamily: "Georgia, serif" }}>Messages</h1>
      <p style={{ color: "#9CA3AF", fontSize: 14, margin: "0 0 16px" }}>Community conversations</p>

      <div style={{ position: "relative", marginBottom: 20 }}>
        <Search size={16} color="#9CA3AF" style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }} />
        <input placeholder="Search conversations…" style={{ width: "100%", padding: "12px 12px 12px 36px", borderRadius: 12, border: "1.5px solid #E5E7EB", fontSize: 14, boxSizing: "border-box" }} />
      </div>

      {conversations.length === 0 ? (
        <EmptyState icon={MessageCircle} title="No messages yet" subtitle="Accept a task or post a request to start chatting!" />
      ) : (
        conversations.map(conv => {
          const u = conv.messages.filter(m => !m.read && m.senderId !== "currentUser").length;
          return (
            <div key={conv.id} onClick={() => setActiveConv(conv)} style={{ background: "white", borderRadius: 14, padding: "14px", marginBottom: 10, border: "1px solid #F0E8E2", cursor: "pointer", display: "flex", alignItems: "center", gap: 12, transition: "box-shadow 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 16px rgba(232,93,38,0.1)"}
              onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
              <div style={{ position: "relative" }}>
                <UserAvatar user={conv.otherUser} size={48} showLevel />
                {u > 0 && <div style={{ position: "absolute", top: -2, right: -2, width: 18, height: 18, borderRadius: "50%", background: CORAL, color: "white", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid white" }}>{u}</div>}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                  <p style={{ fontSize: 15, fontWeight: u > 0 ? 700 : 600, color: "#1F2937", margin: 0 }}>{conv.otherUser.name}</p>
                  <span style={{ fontSize: 11, color: "#9CA3AF" }}>{timeAgo(conv.lastMessage.createdAt)}</span>
                </div>
                <p style={{ fontSize: 13, color: u > 0 ? "#1F2937" : "#9CA3AF", margin: 0, fontWeight: u > 0 ? 600 : 400, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {conv.lastMessage.senderId === "currentUser" ? "You: " : ""}{conv.lastMessage.content}
                </p>
              </div>
              <ChevronRight size={16} color="#D1D5DB" style={{ flexShrink: 0 }} />
            </div>
          );
        })
      )}

      <div style={{ background: CORAL_LIGHT, borderRadius: 14, padding: 14, marginTop: 16, display: "flex", gap: 10, alignItems: "flex-start" }}>
        <Shield size={20} color={CORAL} style={{ flexShrink: 0, marginTop: 1 }} />
        <div>
          <p style={{ fontSize: 13, fontWeight: 700, color: CORAL_DARK, margin: "0 0 2px" }}>Community moderation on</p>
          <p style={{ fontSize: 12, color: "#78350F", margin: 0 }}>Messages are scanned for harmful content. Report anything that feels unsafe.</p>
        </div>
      </div>
    </div>
  );
}

function ProfilePage({ userId, onBack }) {
  const user = getUser(userId) || getUser("currentUser");
  const isCurrentUser = user.id === "currentUser";
  const [tab, setTab] = useState("helped");
  const [showReport, setShowReport] = useState(false);
  const level = getTrustLevel(user.trustScore);
  const progress = getTrustProgress(user.trustScore);
  const userReviews = REVIEWS.filter(r => r.reviewedId === user.id);
  const helped = HELP_REQUESTS.filter(t => t.acceptedBy === user.id);
  const requested = HELP_REQUESTS.filter(t => t.createdBy === user.id);

  return (
    <div style={{ padding: "0 0 100px" }}>
      {showReport && !isCurrentUser && <ReportDialog reportedUser={user} onClose={() => setShowReport(false)} />}

      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${CORAL}, #F97316)`, padding: "20px 20px 48px", position: "relative" }}>
        {onBack && (
          <button onClick={onBack} style={{ background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 10, padding: "8px 12px", color: "white", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, marginBottom: 16, fontSize: 14, fontWeight: 600 }}>
            <ArrowLeft size={16} /> Back
          </button>
        )}
        {!isCurrentUser && (
          <button onClick={() => setShowReport(true)} style={{ position: "absolute", top: 16, right: 16, background: "rgba(255,255,255,0.2)", border: "none", borderRadius: 10, padding: 8, cursor: "pointer" }}>
            <MoreVertical size={18} color="white" />
          </button>
        )}
      </div>

      <div style={{ padding: "0 20px", marginTop: -36 }}>
        {/* Profile card */}
        <div style={{ background: "white", borderRadius: 20, padding: 20, marginBottom: 16, border: "1px solid #F0E8E2" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 14, marginBottom: 14 }}>
            <UserAvatar user={user} size={72} showLevel />
            <div>
              <h2 style={{ fontSize: 20, fontWeight: 800, color: "#1F2937", margin: "0 0 4px", fontFamily: "Georgia, serif" }}>{user.name}</h2>
              <TrustBadge level={level.name} size="lg" />
            </div>
          </div>
          <p style={{ fontSize: 14, color: "#6B7280", margin: "0 0 12px", lineHeight: 1.5 }}>{user.bio}</p>
          <div style={{ display: "flex", gap: 16, fontSize: 13, color: "#9CA3AF" }}>
            <span><MapPin size={12} style={{ display: "inline", marginRight: 3 }} />{user.location}</span>
            <span><Clock size={12} style={{ display: "inline", marginRight: 3 }} />Since {new Date(user.joinedAt).getFullYear()}</span>
          </div>
        </div>

        <StatsBar user={user} />
        <TrustCard user={user} />

        {/* Skills */}
        {user.skills.length > 0 && (
          <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 16, border: "1px solid #F0E8E2" }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: "#374151", marginBottom: 10 }}>Skills</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {user.skills.map(s => (
                <span key={s} style={{ background: "#F5F0EB", color: "#78350F", padding: "5px 12px", borderRadius: 99, fontSize: 12, fontWeight: 600 }}>{s}</span>
              ))}
            </div>
          </div>
        )}

        {/* Rating summary */}
        <div style={{ background: "white", borderRadius: 16, padding: 16, marginBottom: 16, border: "1px solid #F0E8E2", display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: 36, fontWeight: 800, color: "#1F2937", margin: 0, fontFamily: "Georgia, serif" }}>{user.averageRating.toFixed(1)}</p>
            <HeartRating rating={Math.round(user.averageRating)} size={16} />
            <p style={{ fontSize: 12, color: "#9CA3AF", margin: "4px 0 0" }}>{user.totalRatings} ratings</p>
          </div>
          <div style={{ flex: 1 }}>
            {[5, 4, 3, 2, 1].map(n => {
              const count = userReviews.filter(r => r.rating === n).length || (n === 5 ? Math.floor(user.totalRatings * 0.8) : n === 4 ? Math.floor(user.totalRatings * 0.15) : 0);
              const pct = user.totalRatings > 0 ? (count / user.totalRatings) * 100 : 0;
              return (
                <div key={n} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                  <span style={{ fontSize: 11, color: "#6B7280", width: 8 }}>{n}</span>
                  <Heart size={10} fill={CORAL} color={CORAL} />
                  <div style={{ flex: 1, height: 5, background: "#F5F0EB", borderRadius: 99 }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: CORAL, borderRadius: 99 }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, background: "#F5F0EB", borderRadius: 12, padding: 4, marginBottom: 16 }}>
          {[["helped", `Helped (${helped.length})`], ["requested", `Requested (${requested.length})`], ["reviews", `Reviews (${userReviews.length})`]].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} style={{ flex: 1, padding: "8px 4px", borderRadius: 10, border: "none", background: tab === id ? "white" : "transparent", color: tab === id ? CORAL : "#9CA3AF", fontWeight: 700, fontSize: 11, cursor: "pointer" }}>{label}</button>
          ))}
        </div>

        {tab === "helped" && (helped.length === 0 ? <EmptyState icon={Heart} title="No tasks helped yet" subtitle="" /> : helped.map(t => (
          <div key={t.id} style={{ background: "white", borderRadius: 12, padding: "12px 14px", marginBottom: 10, border: "1px solid #F0E8E2", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: STATUS_CONFIG[t.status].bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {t.status === "completed" ? <CheckCircle size={18} color="#10B981" /> : <Clock size={18} color="#8B5CF6" />}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: "#1F2937", margin: 0 }}>{t.title}</p>
              <p style={{ fontSize: 12, color: "#9CA3AF", margin: 0 }}>{t.category} · {timeAgo(t.createdAt)}</p>
            </div>
            {t.rating && <HeartRating rating={t.rating} size={13} />}
          </div>
        )))}

        {tab === "requested" && (requested.length === 0 ? <EmptyState icon={Plus} title="No requests yet" subtitle="" /> : requested.map(t => (
          <div key={t.id} style={{ background: "white", borderRadius: 12, padding: "12px 14px", marginBottom: 10, border: "1px solid #F0E8E2", display: "flex", alignItems: "center", gap: 10 }}>
            <CategoryBadge category={t.category} />
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: "#1F2937", margin: 0 }}>{t.title}</p>
              <span style={{ background: STATUS_CONFIG[t.status].bg, color: STATUS_CONFIG[t.status].color, padding: "2px 8px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>{STATUS_CONFIG[t.status].label}</span>
            </div>
          </div>
        )))}

        {tab === "reviews" && (userReviews.length === 0 ? <EmptyState icon={Star} title="No reviews yet" subtitle="Complete tasks to earn reviews!" /> : userReviews.map(r => {
          const reviewer = getUser(r.reviewerId);
          return reviewer ? (
            <div key={r.id} style={{ background: "white", borderRadius: 14, padding: "14px", marginBottom: 10, border: "1px solid #F0E8E2" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <UserAvatar user={reviewer} size={32} />
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: "#1F2937", margin: 0 }}>{reviewer.name}</p>
                  <HeartRating rating={r.rating} size={13} />
                </div>
                <span style={{ marginLeft: "auto", fontSize: 11, color: "#9CA3AF" }}>{timeAgo(r.createdAt)}</span>
              </div>
              <p style={{ fontSize: 14, color: "#4B5563", margin: 0, lineHeight: 1.5, fontStyle: "italic" }}>"{r.comment}"</p>
            </div>
          ) : null;
        }))}
      </div>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────

function BottomNav({ currentTab, onTab, unreadCount }) {
  const tabs = [
    { id: "home", icon: Home, label: "Home" },
    { id: "new", icon: Plus, label: "Post" },
    { id: "my-tasks", icon: CheckCircle, label: "Tasks" },
    { id: "messages", icon: MessageCircle, label: "Messages", badge: unreadCount },
    { id: "profile", icon: User, label: "Profile" },
  ];
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "white", borderTop: "1px solid #F0E8E2", display: "flex", zIndex: 100, paddingBottom: "env(safe-area-inset-bottom, 8px)" }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => onTab(t.id)} style={{ flex: 1, padding: "10px 0 6px", border: "none", background: "transparent", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, position: "relative" }}>
          {t.badge > 0 && (
            <div style={{ position: "absolute", top: 6, right: "calc(50% - 14px)", width: 16, height: 16, borderRadius: "50%", background: CORAL, color: "white", fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid white" }}>{t.badge}</div>
          )}
          {t.id === "new" ? (
            <div style={{ width: 46, height: 46, borderRadius: "50%", background: currentTab === t.id ? CORAL_DARK : CORAL, display: "flex", alignItems: "center", justifyContent: "center", marginTop: -20, boxShadow: "0 4px 14px rgba(232,93,38,0.35)" }}>
              <t.icon size={22} color="white" />
            </div>
          ) : (
            <t.icon size={22} color={currentTab === t.id ? CORAL : "#D1D5DB"} />
          )}
          {t.id !== "new" && <span style={{ fontSize: 10, color: currentTab === t.id ? CORAL : "#D1D5DB", fontWeight: currentTab === t.id ? 700 : 400 }}>{t.label}</span>}
        </button>
      ))}
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────

export default function HelpNear() {
  const [tab, setTab] = useState("home");
  const [selectedTask, setSelectedTask] = useState(null);
  const [profileUserId, setProfileUserId] = useState(null);
  const unreadCount = MESSAGES.filter(m => !m.read && m.receiverId === "currentUser").length;

  const handleTaskClick = (task) => setSelectedTask(task);
  const handleTab = (t) => {
    if (t === "new") { setTab("new"); setSelectedTask(null); setProfileUserId(null); return; }
    setTab(t); setSelectedTask(null); setProfileUserId(null);
  };

  let content;
  if (selectedTask) {
    content = <TaskDetailPage task={selectedTask} onBack={() => setSelectedTask(null)} onNavigate={handleTab} />;
  } else if (profileUserId) {
    content = <ProfilePage userId={profileUserId} onBack={() => setProfileUserId(null)} />;
  } else if (tab === "home") {
    content = <HomePage onTaskClick={handleTaskClick} onNewRequest={() => setTab("new")} />;
  } else if (tab === "new") {
    content = <NewRequestPage onBack={() => setTab("home")} />;
  } else if (tab === "my-tasks") {
    content = <MyTasksPage onTaskClick={handleTaskClick} />;
  } else if (tab === "messages") {
    content = <MessagesPage />;
  } else if (tab === "profile") {
    content = <ProfilePage userId="currentUser" />;
  }

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#FDF8F5", minHeight: "100vh", maxWidth: 480, margin: "0 auto", position: "relative" }}>
      {/* App header */}
      {!selectedTask && !profileUserId && (
        <div style={{ background: "white", padding: "12px 20px", borderBottom: "1px solid #F0E8E2", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 90 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: `linear-gradient(135deg, ${CORAL}, #F97316)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Heart size={18} fill="white" color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: 18, color: "#1F2937", fontFamily: "Georgia, serif" }}>HelpNear</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ position: "relative" }}>
              <Bell size={22} color="#6B7280" />
              <div style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, borderRadius: "50%", background: CORAL }} />
            </div>
            <button onClick={() => { setTab("profile"); setSelectedTask(null); setProfileUserId(null); }} style={{ background: "none", border: "none", cursor: "pointer" }}>
              <UserAvatar user={getUser("currentUser")} size={34} showLevel />
            </button>
          </div>
        </div>
      )}

      <div style={{ overflowY: "auto" }}>{content}</div>
      <BottomNav currentTab={tab} onTab={handleTab} unreadCount={unreadCount} />
    </div>
  );
}

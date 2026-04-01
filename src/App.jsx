import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarDays,
  ChevronRight,
  ChevronDown,
  Clock3,
  MapPin,
  Users,
  Send,
  Trash2,
  Pencil,
  Bell,
  Bot,
  User,
  CheckCircle2,
  ArrowRight,
  Workflow,
  Link as LinkIcon,
  ListTodo,
  ContactRound,
  Mail,
  FolderKanban,
  File,
  GraduationCap,
  GripVertical,
  Video,
  PlayCircle,
  FileText,
  CalendarPlus,
  Boxes,
  Cpu,
  Database,
  PanelTop,
  Wand2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const CURRENT_USER = "我";
const companyOptions = ["微微教育公司", "微微科技公司", "微微集团总部"];

const scheduleSeed = [
  {
    id: "s1",
    title: "产品周会日程",
    start: "09:30",
    end: "10:30",
    time: "09:30 - 10:30",
    location: "3F Alpha 会议室 / 飞书会议",
    attendees: ["李四", "王五", "设计组", "研发组"],
    reminder: "开始前 15 分钟",
    notes: "同步本周核心目标、跨组依赖与风险。",
    status: "confirmed",
    dateLabel: "今天",
    linkedMeetingId: null,
  },
  {
    id: "s2",
    title: "增长策略评审日程",
    start: "14:00",
    end: "15:00",
    time: "14:00 - 15:00",
    location: "线上协作",
    attendees: ["李四", "王五", "商业化团队"],
    reminder: "开始前 15 分钟",
    notes: "评审新增投放方案、留存实验与预算调配。",
    status: "attention",
    dateLabel: "今天",
    linkedMeetingId: "m1",
  },
  {
    id: "s3",
    title: "设计评审日程",
    start: "16:00",
    end: "16:30",
    time: "16:00 - 16:30",
    location: "线上协作",
    attendees: ["李四", "设计组"],
    reminder: "开始前 10 分钟",
    notes: "确认新版本首页交互和卡片规范。",
    status: "confirmed",
    dateLabel: "今天",
    linkedMeetingId: "m2",
  },
  {
    id: "s4",
    title: "1:1 同步日程",
    start: "17:30",
    end: "18:00",
    time: "17:30 - 18:00",
    location: "咖啡区",
    attendees: ["直属经理"],
    reminder: "开始前 10 分钟",
    notes: "同步本周进展与下阶段成长目标。",
    status: "confirmed",
    dateLabel: "今天",
    linkedMeetingId: null,
  },
];

const meetingSeed = [
  {
    id: "m1",
    title: "增长策略评审会",
    start: "14:00",
    end: "15:00",
    time: "今天 14:00 - 15:00",
    room: "飞书会议 / 302",
    participants: ["李四", "王五", "商业化团队"],
    status: "scheduled",
    agenda: "评审新增投放方案、留存实验与预算调配。",
    linkedScheduleId: "s2",
    recordId: null,
  },
  {
    id: "m2",
    title: "设计评审会",
    start: "16:00",
    end: "16:30",
    time: "今天 16:00 - 16:30",
    room: "飞书会议进行中",
    participants: ["李四", "设计组"],
    status: "live",
    agenda: "确认新版本首页交互和卡片规范。",
    linkedScheduleId: "s3",
    recordId: null,
  },
  {
    id: "m3",
    title: "渠道复盘会",
    start: "18:00",
    end: "19:00",
    time: "昨天 18:00 - 19:00",
    room: "飞书会议",
    participants: ["市场组", "销售组"],
    status: "ended",
    agenda: "复盘上周渠道投放与线索转化情况。",
    linkedScheduleId: null,
    recordId: "r1",
  },
];

const recordSeed = [
  {
    id: "r1",
    title: "渠道复盘会记录",
    meetingId: "m3",
    time: "昨天 18:00 - 19:00",
    speakers: ["市场组", "销售组"],
    summary: "确认 3 个渠道优化项，收敛 2 个低效投放方向。",
    actions: ["下周补充投放素材", "复核销售跟进链路", "更新线索分层规则"],
  },
];

const mailSeed = [
  {
    id: "mail1",
    subject: "设计评审纪要待补充",
    sender: "王五",
    recipients: [CURRENT_USER],
    cc: ["设计组"],
    time: "今天 10:18",
    preview: "请补充首页卡片交互的结论，今晚发版本邮件前需要同步。",
    body: "李四，你好，设计评审会里关于首页卡片交互的结论还缺一段，请补充到纪要里，今晚发版本邮件前需要同步给设计组。",
    status: "unread",
    folder: "inbox",
  },
  {
    id: "mail2",
    subject: "Q2 预算说明已回收",
    sender: "财务BP",
    recipients: [CURRENT_USER],
    cc: ["商业化团队"],
    time: "今天 13:05",
    preview: "预算说明已回收，财务会按当前版本进入审批口径。",
    body: "预算说明已回收，财务会按当前版本进入审批口径。如后续还有新增投放实验，请单独补邮件说明。",
    status: "read",
    folder: "inbox",
  },
  {
    id: "mail3",
    subject: "渠道周报请确认",
    sender: "市场组",
    recipients: [CURRENT_USER],
    cc: [],
    time: "昨天 18:42",
    preview: "本周渠道周报已整理完毕，请确认是否可以归档。",
    body: "本周渠道周报已整理完毕，请确认是否可以归档。如果没有补充意见，我们会在今晚同步到部门周报库。",
    status: "unread",
    folder: "inbox",
  },
];

const docsSeed = [
  {
    id: "doc1",
    title: "Q2 增长复盘",
    owner: CURRENT_USER,
    updatedAt: "今天 11:20",
    location: "增长团队 / 复盘",
    summary: "沉淀 Q2 投放结果、留存实验表现和下季度优化方向。",
    access: "团队可见",
    favorite: true,
    sharedWithMe: false,
  },
  {
    id: "doc2",
    title: "首页改版需求说明",
    owner: "设计组",
    updatedAt: "今天 09:45",
    location: "产品设计 / 需求",
    summary: "整理首页改版目标、交互草图和交付节奏。",
    access: "与我共享",
    favorite: false,
    sharedWithMe: true,
  },
  {
    id: "doc3",
    title: "预算审批材料",
    owner: CURRENT_USER,
    updatedAt: "昨天 16:10",
    location: "财务协作 / 审批材料",
    summary: "汇总采购预算、审批依据和补充说明。",
    access: "仅审批链可见",
    favorite: false,
    sharedWithMe: false,
  },
  {
    id: "doc4",
    title: "渠道投放周报模板",
    owner: "市场组",
    updatedAt: "昨天 14:35",
    location: "市场组 / 模板",
    summary: "统一渠道投放周报字段和展示格式。",
    access: "与我共享",
    favorite: true,
    sharedWithMe: true,
  },
];

const driveSeed = [
  {
    id: "drv1",
    name: "Q2-增长复盘.pdf",
    owner: CURRENT_USER,
    updatedAt: "今天 10:40",
    location: "/我的文件/复盘",
    size: "12.4 MB",
    type: "PDF",
    sharedWith: ["商业化团队"],
  },
  {
    id: "drv2",
    name: "首页改版交互稿.fig",
    owner: CURRENT_USER,
    updatedAt: "今天 09:15",
    location: "/我的文件/设计协作",
    size: "28.7 MB",
    type: "FIG",
    sharedWith: ["设计组", "研发组"],
  },
  {
    id: "drv3",
    name: "预算审批附件.xlsx",
    owner: CURRENT_USER,
    updatedAt: "昨天 17:20",
    location: "/我的文件/审批材料",
    size: "1.8 MB",
    type: "XLSX",
    sharedWith: [],
  },
];

const todoSeed = [
  {
    id: "td1",
    title: "审批：采购 2 台设计师笔记本",
    summary: "张三提交了设备采购申请，预算和配置已补齐，等待你审批。",
    detail: "申请部门为设计组，设备用于新成员入职，预计总额 36998 元，需要在本周内完成采购。",
    type: "approval",
    status: "pending",
    sender: "张三",
    owner: "设计组",
    approvers: [CURRENT_USER, "财务BP"],
    time: "今天 09:20",
    amount: "36998 元",
    tags: ["审批", "采购"],
  },
  {
    id: "td2",
    title: "事项：补充 Q2 预算说明",
    summary: "财务 BP 需要你补充预算说明，下午结项会前处理。",
    detail: "请补充投放预算的实验假设、分渠道拆解和 ROI 预估，财务会据此锁定下周预算口径。",
    type: "task",
    status: "pending",
    sender: "财务BP",
    owner: "商业化团队",
    assignees: [CURRENT_USER],
    time: "今天 11:10",
    amount: null,
    tags: ["事项", "预算"],
  },
  {
    id: "td3",
    title: "抄送：差旅报销审批已通过",
    summary: "王五的差旅报销流程已结束，你被抄送知会。",
    detail: "本次报销金额 2480 元，审批链路已完成，财务将在 2 个工作日内打款。",
    type: "approval",
    status: "cc",
    sender: "财务共享中心",
    owner: "市场组",
    approvers: [],
    time: "今天 13:40",
    amount: "2480 元",
    tags: ["抄送我", "报销"],
  },
  {
    id: "td4",
    title: "事项：渠道周报已确认",
    summary: "上周渠道周报已完成确认并归档。",
    detail: "市场组已根据你的反馈更新渠道周报并归档，后续只需在周会里同步核心结论。",
    type: "task",
    status: "done",
    sender: "市场组",
    owner: "增长团队",
    assignees: [CURRENT_USER],
    time: "昨天 18:30",
    amount: null,
    tags: ["已处理", "周报"],
  },
];

const freeSlots = [
  {
    id: "slot1",
    label: "下周二 10:00 - 11:00",
    detail: "李四 / 王五 / 商业化团队均有空，冲突最低",
    confidence: "推荐",
  },
  {
    id: "slot2",
    label: "下周二 15:00 - 16:00",
    detail: "王五 16:00 前需要离开，建议控制时长",
    confidence: "可选",
  },
  {
    id: "slot3",
    label: "下周三 11:00 - 12:00",
    detail: "与另一个跨组同步相邻，节奏稍紧",
    confidence: "备选",
  },
];

const executiveMeetingSlots = [
  {
    id: "exec-slot1",
    label: "今天 15:00 - 15:30",
    detail: "王总 / 林总今天下午共同空闲，适合快速完成方案评审。",
    confidence: "推荐",
  },
  {
    id: "exec-slot2",
    label: "今天 16:30 - 17:00",
    detail: "两位负责人都可参会，且不与后续行程冲突。",
    confidence: "可选",
  },
  {
    id: "exec-slot3",
    label: "今天 18:00 - 18:30",
    detail: "当天最后一段共同空闲时间，建议提前确认。",
    confidence: "备选",
  },
];

const scheduleActions = ["查询今日日程", "修改日程", "取消日程", "新建日程"];
const meetingActions = ["发起会议", "加入会议", "预约会议", "会议记录"];
const generalActions = [...scheduleActions, ...meetingActions];
const todoActions = ["全部待办", "待处理", "我发起的", "已处理", "抄送我", "发起审批"];
const mailActions = ["收件箱", "新建邮件"];
const driveActions = ["我的文件", "上传文件", "下载文件", "共享文件"];
const docsActions = ["全部文档", "我创建的", "与我共享", "我收藏的"];

const domainRegistry = {
  general: {
    key: "general",
    label: "通用",
    icon: Boxes,
    actions: generalActions,
    intro: "你好，我是 vv助手。这里是通用工作台。你可以在这里统一处理日程和会议任务。",
  },
  schedule: {
    key: "schedule",
    label: "日程",
    icon: CalendarDays,
    actions: scheduleActions,
    intro: "你好，我是 vv助手。这里是日程工作台。",
  },
  meeting: {
    key: "meeting",
    label: "会议",
    icon: Video,
    actions: meetingActions,
    intro: "你好，我是 vv助手。这里是会议工作台。",
  },
  todo: {
    key: "todo",
    label: "待办",
    icon: ListTodo,
    actions: todoActions,
    intro: "你好，我是 vv助手。这里是待办工作台。这里会汇总系统级事项、审批和抄送。",
  },
  contacts: {
    key: "contacts",
    label: "通讯录",
    icon: ContactRound,
    actions: [],
    intro: "你好，我是 vv助手。这里是通讯录工作台，当前只开放入口原型。",
  },
  mail: {
    key: "mail",
    label: "邮箱",
    icon: Mail,
    actions: mailActions,
    intro: "你好，我是 vv助手。这里是邮箱工作台。你可以查看收件箱，或直接新建邮件。",
  },
  drive: {
    key: "drive",
    label: "微盘",
    icon: FolderKanban,
    actions: driveActions,
    intro: "你好，我是 vv助手。这里是微盘工作台。你可以查看我的文件、上传文件、下载文件和共享文件。",
  },
  docs: {
    key: "docs",
    label: "文档",
    icon: File,
    actions: docsActions,
    intro: "你好，我是 vv助手。这里是文档工作台。你可以查看全部文档、我创建的、与我共享和我收藏的内容。",
  },
  edu: {
    key: "edu",
    label: "教育",
    icon: GraduationCap,
    actions: [],
    intro: "你好，我是 vv助手。这里是教育工作台，当前只开放入口原型。",
  },
};

const defaultDomainOrder = ["general", "todo", "contacts", "mail", "drive", "docs", "edu"];

const naturalLanguageExamples = {
  general: [
    "请把“设计评审日程”这条日程修改为：标题“设计评审日程”，时间 16:30 - 17:00，地点“线上协作”，提醒“开始前 15 分钟”。",
    "请取消“增长策略评审日程”这条日程，取消原因是“需求变更”，并且通知相关参与人。",
    "请新建一条日程：标题“产品评审日程”，时间“下周二 10:00 - 11:00”，地点“线上协作”，参与人“李四、王五、商业化团队”。",
    "今天帮我约一个王总和林总的空闲时间开会，主题是：方案评审，地点是：王总办公室。",
    "请现在发起一场会议：标题“临时对齐会”，参会人“李四、王五”，会议方式“飞书会议”。",
    "请预约一场会议：标题“产品评审会”，时间“下周二 10:00 - 11:00”，参会人“李四、王五、商业化团队”，会议方式“飞书会议”。",
    "查看“设计评审会”详情",
  ],
  schedule: [
    "请把“设计评审日程”这条日程修改为：标题“设计评审日程”，时间 16:30 - 17:00，地点“线上协作”，提醒“开始前 15 分钟”。",
    "请取消“增长策略评审日程”这条日程，取消原因是“需求变更”，并且通知相关参与人。",
    "请新建一条日程：标题“产品评审日程”，时间“下周二 10:00 - 11:00”，地点“线上协作”，参与人“李四、王五、商业化团队”。",
    "今天帮我约一个王总和林总的空闲时间开会，主题是：方案评审，地点是：王总办公室。",
  ],
  meeting: [
    "请现在发起一场会议：标题“临时对齐会”，参会人“李四、王五”，会议方式“飞书会议”。",
    "请预约一场会议：标题“产品评审会”，时间“下周二 10:00 - 11:00”，参会人“李四、王五、商业化团队”，会议方式“飞书会议”。",
    "查看“设计评审会”详情",
  ],
  todo: [
    "查看“审批：采购 2 台设计师笔记本”详情",
    "处理“事项：补充 Q2 预算说明”",
    "我发起的",
    "请发起一条审批：标题“新增采购审批”，审批模板“通用审批”，审批人“直属经理、财务BP”，抄送“项目群负责人”，金额“5000 元”，说明“用于团队工具采购，请在本周内完成审批”。",
  ],
  mail: [
    "收件箱",
    "查看“设计评审纪要待补充”详情",
    "请新建一封邮件：收件人“设计组,研发组”，抄送“王五”，主题“设计评审结论同步”，内容“首页改版交互已确认，请今天 18:00 前完成最终走查。”。",
  ],
  drive: [
    "我的文件",
    "下载文件",
    "请上传一个文件：文件名“新版本发布说明.pdf”，目录“/我的文件/版本发布”，文件类型“PDF”。",
    "请共享“Q2-增长复盘.pdf”这个文件给“商业化团队,财务BP”，权限“可查看”。",
  ],
  docs: [
    "全部文档",
    "我创建的",
    "查看“Q2 增长复盘”详情",
  ],
};

const scheduleCommands = {
  agenda: 'vvcli calendar +agenda --date today',
  detail: 'vvcli calendar events get --event-id evt_xxx',
  edit: 'vvcli calendar events patch --event-id evt_xxx --start 16:00 --end 16:30',
  cancel: 'vvcli calendar events delete --event-id evt_xxx --notify true',
  freebusy: 'vvcli calendar freebusy query --users "李四,王五,商业化团队" --range next-week',
  create: 'vvcli calendar events create --title "产品评审日程" --time "下周二 10:00-11:00"',
  notify: 'vvcli im +send --to "参与人" --text "日程有变动，请注意"',
};

const meetingCommands = {
  start: 'vvcli vc meetings start --topic "临时讨论会" --participants "李四,王五"',
  join: 'vvcli vc meetings join --meeting-id mtg_xxx',
  detail: 'vvcli vc meetings get --meeting-id mtg_xxx',
  book: 'vvcli vc meetings create --topic "产品评审会" --time "下周二 10:00-11:00"',
  record: 'vvcli vc records get --record-id rec_xxx',
  send: 'vvcli im +send --to "参会人" --text "会议记录已整理好"',
};

const todoCommands = {
  all: "vvcli todo list --scope all",
  pending: "vvcli todo list --status pending",
  initiated: "vvcli todo list --status initiated-by-me",
  done: "vvcli todo list --status done",
  cc: "vvcli todo list --status cc",
  detail: "vvcli todo get --todo-id todo_xxx",
  approve: "vvcli approval task approve --task-id todo_xxx",
  reject: "vvcli approval task reject --task-id todo_xxx",
  complete: "vvcli todo complete --todo-id todo_xxx",
  createApproval: 'vvcli approval create --template "通用审批"',
};

const mailCommands = {
  inbox: "vvcli mail inbox list --folder inbox",
  detail: "vvcli mail get --mail-id mail_xxx",
  send: 'vvcli mail send --to "user@example.com" --subject "主题"',
};

const docsCommands = {
  all: "vvcli docs list --scope all",
  created: "vvcli docs list --scope created-by-me",
  shared: "vvcli docs list --scope shared-with-me",
  favorite: "vvcli docs list --scope favorited",
  detail: "vvcli docs get --doc-id doc_xxx",
};

const driveCommands = {
  mine: "vvcli drive files list --scope mine",
  upload: 'vvcli drive files upload --path "/tmp/file.pdf"',
  download: 'vvcli drive files download --file-id file_xxx --target "~/Downloads"',
  share: 'vvcli drive files share --file-id file_xxx --to "团队" --permission read',
  detail: "vvcli drive files get --file-id file_xxx",
};

const defaultContext = {
  originalIntent: "等待用户提出任务",
  triggerSource: "未触发",
  triggerAction: "无",
  parsedIntent: "空闲",
  resolvedObject: "无",
  fetchedFacts: ["尚未从系统拉取任何数据"],
  missingInfo: ["无"],
  executionPlan: "等待识别任务后再决定走 Shortcut / API Command / Raw API",
  renderPlan: "等待选择合适的 GUI 回显方式",
  nextAction: "从快捷入口或输入框开始",
  systemResult: "无",
  semanticPacket: {
    source: "未触发",
    intent: "无",
    object: "待识别",
    why: "等待用户操作",
    next: "等待新的任务",
  },
  toolPacket: {
    layer: "未执行",
    command: "无",
    inputSummary: "无",
    outputSummary: "无",
    next: "无",
  },
  replayDecision: {
    cardType: "无",
    reason: "等待任务",
    contextUsed: "无",
    next: "无",
  },
};

function createInitialAssistantMessage(domain) {
  const config = domainRegistry[domain];
  return {
    id: `${domain}-m1`,
    role: "assistant",
    type: "intro",
    text: config?.intro || "你好，我是 vv助手。",
    suggestions: config?.actions || [],
  };
}

function createInitialSession(domain) {
  const config = domainRegistry[domain];
  return {
    messages: [createInitialAssistantMessage(domain)],
    input: "",
    currentTask: "等待用户发起任务",
    lastCommand:
      domain === "general"
        ? scheduleCommands.agenda
        : domain === "schedule"
        ? scheduleCommands.agenda
        : domain === "meeting"
          ? meetingCommands.join
          : domain === "todo"
            ? todoCommands.all
            : domain === "mail"
              ? mailCommands.inbox
              : domain === "drive"
                ? driveCommands.mine
              : domain === "docs"
                ? docsCommands.all
            : "vvcli pending --module entry-only",
    activeFlow: { type: "idle" },
    toolLog: [{ id: `${domain}-l1`, label: "系统就绪", detail: config?.actions?.length ? "等待用户发起任务" : "当前业务域仅提供入口原型" }],
    contextTrace: [{ id: `${domain}-t1`, stage: "系统初始化", detail: config?.actions?.length ? "vv助手已就绪，等待用户输入或点击快捷入口。" : `${config?.label || "当前业务域"}入口已就绪，内部功能暂未展开。` }],
    contextBus: JSON.parse(JSON.stringify(defaultContext)),
    activeStage: "human",
    selectedSummary: "无",
    draftSummary: "无",
    consumedMessageIds: [],
  };
}

function toMinutes(value) {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
}

function sortByStart(items) {
  return [...items].sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
}

function createRange(start, end) {
  return `${start} - ${end}`;
}

function meetingStatusBadge(status) {
  if (status === "live") return "border-emerald-300 bg-emerald-50 text-emerald-700";
  if (status === "scheduled") return "border-blue-300 bg-blue-50 text-blue-700";
  if (status === "ended") return "border-slate-300 bg-slate-50 text-slate-700";
  if (status === "cancelled") return "border-red-300 bg-red-50 text-red-700";
  return "border-slate-300 bg-slate-50 text-slate-700";
}

function meetingStatusText(status) {
  if (status === "live") return "进行中";
  if (status === "scheduled") return "已预约";
  if (status === "ended") return "已结束";
  if (status === "cancelled") return "已取消";
  return "正常";
}

function scheduleStatusBadge(status) {
  if (status === "attention") return "border-amber-300 bg-amber-50 text-amber-700";
  if (status === "draft") return "border-blue-300 bg-blue-50 text-blue-700";
  if (status === "cancelled") return "border-red-300 bg-red-50 text-red-700";
  return "border-emerald-300 bg-emerald-50 text-emerald-700";
}

function scheduleStatusText(status) {
  if (status === "attention") return "待处理";
  if (status === "draft") return "草稿";
  if (status === "cancelled") return "已取消";
  return "正常";
}

function todoStatusBadge(status) {
  if (status === "pending") return "border-amber-300 bg-amber-50 text-amber-700";
  if (status === "done") return "border-emerald-300 bg-emerald-50 text-emerald-700";
  if (status === "cc") return "border-blue-300 bg-blue-50 text-blue-700";
  if (status === "rejected") return "border-red-300 bg-red-50 text-red-700";
  return "border-slate-300 bg-slate-50 text-slate-700";
}

function todoStatusText(status) {
  if (status === "pending") return "待处理";
  if (status === "done") return "已处理";
  if (status === "cc") return "抄送我";
  if (status === "rejected") return "已拒绝";
  return "全部待办";
}

function todoTypeText(type) {
  return type === "approval" ? "审批" : "事项";
}

function canCurrentUserProcessTodo(item) {
  if (!item || item.status !== "pending") return false;
  if (item.type === "task") {
    const assignees = item.assignees || [CURRENT_USER];
    return assignees.includes(CURRENT_USER);
  }
  const approvers = item.approvers || [];
  return approvers.includes(CURRENT_USER);
}

function isTodoInitiatedByCurrentUser(item) {
  return item?.type === "approval" && item?.sender === CURRENT_USER;
}

function normalizeText(text) {
  return (text || "").replace(/\s+/g, "").toLowerCase();
}

function resolveChoiceFromText(text, items) {
  const normalized = normalizeText(text);
  const patterns = [
    { list: ["第一个", "第一条", "第1个", "第一项"], index: 0 },
    { list: ["第二个", "第二条", "第2个", "第二项"], index: 1 },
    { list: ["第三个", "第三条", "第3个", "第三项"], index: 2 },
  ];
  for (const pattern of patterns) {
    if (pattern.list.some((keyword) => normalized.includes(normalizeText(keyword))) && items[pattern.index]) {
      return items[pattern.index];
    }
  }
  return items.find((item) => normalized.includes(normalizeText(item.title || item.label || ""))) || null;
}

function inferUserCommand(text) {
  const content = text || "";

  const editSchedule = content.match(/请把“(.+?)”这条日程修改为：标题“(.+?)”，时间 (.+?) - (.+?)，地点“(.+?)”，提醒“(.+?)”。/);
  if (editSchedule) {
    const [, , title, start, end, location, reminder] = editSchedule;
    return `vvcli calendar events patch --event-id evt_xxx --title "${title}" --start "${start}" --end "${end}" --location "${location}" --reminder "${reminder}"`;
  }

  const cancelSchedule = content.match(/请取消“(.+?)”这条日程，取消原因是“(.+?)”(，并且(通知相关参与人|不要通知相关参与人))?。/);
  if (cancelSchedule) {
    const [, , reason] = cancelSchedule;
    return `vvcli calendar events delete --event-id evt_xxx --reason "${reason}" --notify true`;
  }

  const createSchedule = content.match(/请新建一条日程：标题“(.+?)”，时间“(.+?)”，地点“(.+?)”，参与人“(.+?)”。/);
  if (createSchedule) {
    const [, title, time, location, attendees] = createSchedule;
    return `vvcli calendar events create --title "${title}" --time "${time}" --location "${location}" --attendees "${attendees}"`;
  }

  const startMeeting = content.match(/请现在发起一场会议：标题“(.+?)”，参会人“(.+?)”，会议方式“(.+?)”。/);
  if (startMeeting) {
    const [, title, participants, room] = startMeeting;
    return `vvcli vc meetings start --topic "${title}" --participants "${participants}" --room "${room}"`;
  }

  const bookMeeting = content.match(/请预约一场会议：标题“(.+?)”，时间“(.+?)”，参会人“(.+?)”，会议方式“(.+?)”。/);
  if (bookMeeting) {
    const [, title, time, participants, room] = bookMeeting;
    return `vvcli vc meetings create --topic "${title}" --time "${time}" --participants "${participants}" --room "${room}"`;
  }

  const complexMeeting = content.match(/今天帮我约一个(.+?)和(.+?)的空闲时间开会，主题是：(.+?)，地点是：(.+?)。/);
  if (complexMeeting) {
    const [, personA, personB] = complexMeeting;
    return `vvcli calendar freebusy query --users "${personA},${personB}" --range today`;
  }

  const sendMessage = content.match(/请把这条通知发送出去：对象“(.+?)”，接收人“(.+?)”，内容“(.+?)”。/);
  if (sendMessage) {
    const [, , to, body] = sendMessage;
    return `vvcli im +send --to "${to}" --text "${body}"`;
  }

  const createApproval = content.match(/请发起一条审批：标题“(.+?)”，审批模板“(.+?)”，审批人“(.+?)”，抄送“(.+?)”，金额“(.+?)”，说明“(.+?)”。/);
  if (createApproval) {
    const [, title, template, approvers, cc, amount, detail] = createApproval;
    return `vvcli approval create --title "${title}" --template "${template}" --approvers "${approvers}" --cc "${cc}" --amount "${amount}" --detail "${detail}"`;
  }

  const createMail = content.match(/请新建一封邮件：收件人“(.+?)”，抄送“(.+?)”，主题“(.+?)”，内容“(.+?)”。/);
  if (createMail) {
    const [, to, cc, subject, body] = createMail;
    return `vvcli mail send --to "${to}" --cc "${cc}" --subject "${subject}" --body "${body}"`;
  }

  const uploadFile = content.match(/请上传一个文件：文件名“(.+?)”，目录“(.+?)”，文件类型“(.+?)”。/);
  if (uploadFile) {
    const [, name, directory, fileType] = uploadFile;
    return `vvcli drive files upload --name "${name}" --directory "${directory}" --type "${fileType}"`;
  }

  const shareFile = content.match(/请共享“(.+?)”这个文件给“(.+?)”，权限“(.+?)”。/);
  if (shareFile) {
    const [, name, to, permission] = shareFile;
    return `vvcli drive files share --file "${name}" --to "${to}" --permission "${permission}"`;
  }

  const downloadFile = content.match(/下载“(.+?)”/);
  if (downloadFile) {
    const [, name] = downloadFile;
    return `vvcli drive files download --file "${name}" --target "~/Downloads"`;
  }

  const genericDetail = content.match(/查看“(.+?)”详情/);
  if (genericDetail) {
    const [, title] = genericDetail;
    if (title.includes("日程")) return scheduleCommands.detail;
    if (title.includes("审批：") || title.includes("事项：") || title.includes("抄送：")) return todoCommands.detail;
    if (mailSeed.some((item) => item.subject === title)) return mailCommands.detail;
    if (driveSeed.some((item) => item.name === title)) return driveCommands.detail;
    if (docsSeed.some((item) => item.title === title)) return docsCommands.detail;
    if (title.includes("记录")) return meetingCommands.record;
    if (title.includes("会")) return meetingCommands.detail;
  }

  const todoApprove = content.match(/同意“(.+?)”/);
  if (todoApprove) return todoCommands.approve;

  const todoReject = content.match(/拒绝“(.+?)”/);
  if (todoReject) return todoCommands.reject;

  const todoComplete = content.match(/处理“(.+?)”/);
  if (todoComplete) return todoCommands.complete;

  if (content.includes("查询今日日程") || content.includes("今天安排")) return scheduleCommands.agenda;
  if (content.includes("查看") && content.includes("日程") && content.includes("详情")) return scheduleCommands.detail;
  if (content === "修改日程" || content.includes("修改日程")) return scheduleCommands.agenda;
  if (content === "取消日程" || content.includes("取消日程")) return scheduleCommands.agenda;
  if (content.includes("新建日程")) return null;
  if (content.includes("发起会议")) return null;
  if (content.includes("加入会议")) return meetingCommands.join;
  if (content.includes("预约会议")) return scheduleCommands.freebusy;
  if (content.includes("会议记录") || (content.includes("查看") && content.includes("记录"))) return meetingCommands.record;
  if (content.includes("查看") && content.includes("会议") && content.includes("详情")) return meetingCommands.detail;
  if (content.includes("全部待办")) return todoCommands.all;
  if (content.includes("待处理")) return todoCommands.pending;
  if (content.includes("我发起的")) return todoCommands.initiated;
  if (content.includes("已处理")) return todoCommands.done;
  if (content.includes("抄送我")) return todoCommands.cc;
  if (content.includes("收件箱")) return mailCommands.inbox;
  if (content.includes("新建邮件")) return null;
  if (content.includes("我的文件")) return driveCommands.mine;
  if (content.includes("上传文件")) return null;
  if (content.includes("下载文件")) return driveCommands.download;
  if (content.includes("共享文件")) return driveCommands.share;
  if (content.includes("全部文档")) return docsCommands.all;
  if (content.includes("我创建的")) return docsCommands.created;
  if (content.includes("与我共享")) return docsCommands.shared;
  if (content.includes("我收藏的")) return docsCommands.favorite;
  if (content.includes("发起审批")) return null;
  if (content.includes("生成摘要")) return "vvcli vc records summarize --record-id rec_xxx";
  if (content.includes("发送“") && content.includes("会议记录")) return meetingCommands.send;

  return null;
}

function parseDirectIntent(text) {
  const content = text || "";

  const editSchedule = content.match(/请把“(.+?)”这条日程修改为：标题“(.+?)”，时间 (.+?) - (.+?)，地点“(.+?)”，提醒“(.+?)”。/);
  if (editSchedule) {
    const [, sourceTitle, title, start, end, location, reminder] = editSchedule;
    return { type: "schedule-edit", sourceTitle, draft: { title, start, end, location, reminder } };
  }

  const cancelSchedule = content.match(/请取消“(.+?)”这条日程，取消原因是“(.+?)”(，并且(通知相关参与人|不要通知相关参与人))?。/);
  if (cancelSchedule) {
    const [, title, reason] = cancelSchedule;
    return { type: "schedule-cancel", title, reason };
  }

  const createSchedule = content.match(/请新建一条日程：标题“(.+?)”，时间“(.+?)”，地点“(.+?)”，参与人“(.+?)”。/);
  if (createSchedule) {
    const [, title, slotLabel, location, attendees] = createSchedule;
    return { type: "schedule-create", slotLabel, draft: { title, slotLabel, location, attendees } };
  }

  const startMeeting = content.match(/请现在发起一场会议：标题“(.+?)”，参会人“(.+?)”，会议方式“(.+?)”。/);
  if (startMeeting) {
    const [, title, participants, room] = startMeeting;
    return { type: "meeting-start", draft: { title, participants, room } };
  }

  const bookMeeting = content.match(/请预约一场会议：标题“(.+?)”，时间“(.+?)”，参会人“(.+?)”，会议方式“(.+?)”。/);
  if (bookMeeting) {
    const [, title, slotLabel, participants, room] = bookMeeting;
    return { type: "meeting-book", slotLabel, draft: { title, participants, room, slotLabel } };
  }

  const complexMeeting = content.match(/今天帮我约一个(.+?)和(.+?)的空闲时间开会，主题是：(.+?)，地点是：(.+?)。/);
  if (complexMeeting) {
    const [, personA, personB, title, room] = complexMeeting;
    return {
      type: "meeting-freebusy",
      request: {
        users: [personA, personB],
        rangeLabel: "今天",
        title,
        room,
        slots: executiveMeetingSlots,
      },
    };
  }

  const createApproval = content.match(/请发起一条审批：标题“(.+?)”，审批模板“(.+?)”，审批人“(.+?)”，抄送“(.+?)”，金额“(.+?)”，说明“(.+?)”。/);
  if (createApproval) {
    const [, title, template, approvers, cc, amount, detail] = createApproval;
    return { type: "approval-create", draft: { title, template, approvers, cc, amount, detail } };
  }

  const createMail = content.match(/请新建一封邮件：收件人“(.+?)”，抄送“(.+?)”，主题“(.+?)”，内容“(.+?)”。/);
  if (createMail) {
    const [, to, cc, subject, body] = createMail;
    return { type: "mail-create", draft: { to, cc, subject, body } };
  }

  const uploadFile = content.match(/请上传一个文件：文件名“(.+?)”，目录“(.+?)”，文件类型“(.+?)”。/);
  if (uploadFile) {
    const [, name, directory, fileType] = uploadFile;
    return { type: "drive-upload", draft: { name, directory, fileType } };
  }

  const shareFile = content.match(/请共享“(.+?)”这个文件给“(.+?)”，权限“(.+?)”。/);
  if (shareFile) {
    const [, fileName, recipients, permission] = shareFile;
    return { type: "drive-share", fileName, draft: { recipients, permission } };
  }

  const downloadFile = content.match(/下载“(.+?)”/);
  if (downloadFile) return { type: "drive-download", fileName: downloadFile[1] };

  const todoApprove = content.match(/同意“(.+?)”/);
  if (todoApprove) return { type: "todo-approve", title: todoApprove[1] };

  const todoReject = content.match(/拒绝“(.+?)”/);
  if (todoReject) return { type: "todo-reject", title: todoReject[1] };

  const todoComplete = content.match(/处理“(.+?)”/);
  if (todoComplete) return { type: "todo-complete", title: todoComplete[1] };

  return null;
}

function resolveSlotBase(slotLabel) {
  const match = (slotLabel || "").match(/(今天|下周[一二三四五六日天])\s*(\d{2}:\d{2})\s*-\s*(\d{2}:\d{2})/);
  if (!match) return null;
  return {
    dateLabel: match[1],
    start: match[2],
    end: match[3],
  };
}

function findItemByTitle(items, title) {
  const normalized = normalizeText(title);
  return items.find((item) => normalizeText(item.title) === normalized) || items.find((item) => {
    const current = normalizeText(item.title);
    return current.includes(normalized) || normalized.includes(current);
  }) || null;
}

function DomainButton({ active, icon: Icon, label, onClick, onDragStart, onDragOver, onDrop, isDragging }) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      className={`flex items-center gap-2 rounded-2xl transition ${isDragging ? "opacity-60" : "opacity-100"}`}
    >
      <button
        onClick={onClick}
        className={`flex min-w-0 flex-1 items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${active ? "border-blue-600 bg-blue-600 text-white shadow-[0_10px_24px_rgba(37,99,235,0.25)]" : "border-blue-100 bg-white hover:bg-blue-50"}`}
      >
        <div className={`rounded-xl p-2 ${active ? "bg-white/15" : "bg-blue-50 text-blue-600"}`}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="flex-1 truncate">
          <div className="font-medium">{label}</div>
        </div>
        <div className={`rounded-lg p-1 ${active ? "bg-white/10" : "bg-blue-50 text-blue-500"}`}>
          <GripVertical className="h-4 w-4" />
        </div>
      </button>
    </div>
  );
}

function ChatBubble({ role, children }) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`min-w-0 rounded-2xl px-4 py-3 shadow-sm ${isUser ? "ml-auto w-fit max-w-[34rem] overflow-hidden bg-blue-600 text-white" : "max-w-[92%] border bg-white"}`}>
        {children}
      </div>
    </div>
  );
}

function IntroMessage({ text }) {
  return (
    <ChatBubble role="assistant">
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <Bot className="h-4 w-4" />
          </span>
          vv助手
        </div>
        <p className="text-sm leading-6 text-slate-700">{text}</p>
      </div>
    </ChatBubble>
  );
}

function AssistantText({ text }) {
  return (
    <ChatBubble role="assistant">
      <div className="text-sm leading-6 text-slate-700">{text}</div>
    </ChatBubble>
  );
}

function NaturalLanguageHint({ text = "只有真正提交执行时，才会生成一条带完整参数的自然语言指令发给 vv助手。卡片内部的填写、切换、返回属于本地交互。" }) {
  return (
    <div className="rounded-xl border border-dashed bg-white/70 px-3 py-2 text-xs leading-5 text-slate-500">
      {text}
    </div>
  );
}

function ChoiceCard({ title, description, items, onPick, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <NaturalLanguageHint text="这里是卡片内选择，不会立刻发给 vv助手。选定对象后，后续真正执行时才会把对象信息带进指令里。" />
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onPick(item)}
            disabled={disabled}
            className="flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-left transition hover:bg-slate-50"
          >
            <div>
              <div className="font-medium text-slate-900">{item.title}</div>
              <div className="mt-1 text-xs text-slate-500">{item.meta}</div>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400" />
          </button>
        ))}
      </CardContent>
    </Card>
  );
}

function ScheduleCard({ item, onAction, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium text-slate-900">{item.title}</div>
          <div className="mt-1 truncate text-xs text-slate-500">
            {item.time} / {item.location} / {item.attendees.join("、")}
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction("schedule-detail", item)}>
            查看详情
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function ScheduleAgendaCard({ items, onAction, disabled = false }) {
  return (
    <div className="space-y-3">
      <ChatBubble role="assistant">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium"><CalendarDays className="h-4 w-4" />今天的日程</div>
          <p className="text-sm leading-6 text-slate-700">我已经把今天的安排整理好了，你可以继续查看详情、修改日程、取消日程，或者通知参与人。</p>
        </div>
      </ChatBubble>
      <div className="space-y-3 pl-1">
        {items.map((item) => <ScheduleCard key={item.id} item={item} onAction={onAction} disabled={disabled} />)}
      </div>
    </div>
  );
}

function ScheduleDetailCard({ item, onAction, disabled = false }) {
  if (!item) return null;
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">日程详情</CardTitle>
        <CardDescription>你可以继续修改日程、通知参与人，或者取消日程。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="space-y-2 rounded-xl border bg-white p-4 text-slate-700">
          <div><span className="font-medium text-slate-900">标题：</span>{item.title}</div>
          <div><span className="font-medium text-slate-900">时间：</span>{item.time}</div>
          <div><span className="font-medium text-slate-900">地点：</span>{item.location}</div>
          <div><span className="font-medium text-slate-900">参与人：</span>{item.attendees.join("、")}</div>
          <div><span className="font-medium text-slate-900">提醒：</span>{item.reminder}</div>
          <div><span className="font-medium text-slate-900">备注：</span>{item.notes}</div>
          {item.linkedMeetingId && <div><span className="font-medium text-slate-900">关联会议：</span>已关联会议模块</div>}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction("schedule-edit", item)}>改时间</Button>
          <Button size="sm" variant="secondary" className="rounded-xl" disabled={disabled} onClick={() => onAction("schedule-notify", item)}>通知参与人</Button>
          <Button size="sm" variant="outline" className="rounded-xl text-red-600" disabled={disabled} onClick={() => onAction("schedule-cancel", item)}>取消日程</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function ScheduleEditForm({ draft, item, onChange, onConfirm, onCancel }) {
  return (
    <Card className="rounded-2xl border-blue-200 bg-blue-50/50 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">修改日程</CardTitle>
        <CardDescription>调整下面的字段，然后直接确认修改。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <NaturalLanguageHint text="当你点“确认修改”时，对话里会显式出现一条带标题、时间、地点、提醒等参数的修改指令。" />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">标题</div>
            <Input value={draft.title} onChange={(e) => onChange("title", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">地点</div>
            <Input value={draft.location} onChange={(e) => onChange("location", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">开始时间</div>
            <Input value={draft.start} onChange={(e) => onChange("start", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">结束时间</div>
            <Input value={draft.end} onChange={(e) => onChange("end", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">提醒</div>
            <div className="flex flex-wrap gap-2">
              {["开始前 5 分钟", "开始前 10 分钟", "开始前 15 分钟", "开始前 30 分钟"].map((option) => (
                <Button key={option} size="sm" variant={draft.reminder === option ? "default" : "secondary"} className="rounded-xl" onClick={() => onChange("reminder", option)}>
                  {option}
                </Button>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3 text-slate-600">当前对象：{item.title} · {item.time}</div>
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-xl" onClick={onConfirm}>确认修改</Button>
          <Button variant="secondary" className="rounded-xl" onClick={onCancel}>返回</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function NotifyDraftCard({ text, targetText, onSend, onSkip, onEdit, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">通知草稿</CardTitle>
        <CardDescription>你可以直接发送，也可以先修改文案。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <NaturalLanguageHint text="只有“确认发送”会生成执行指令。编辑文案、暂不发送属于卡片内操作。" />
        <div className="rounded-xl border bg-slate-50 p-4 text-slate-700">{text}</div>
        <div className="rounded-xl border bg-white p-3 text-slate-600">将发送给：{targetText}</div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" className="rounded-xl" disabled={disabled} onClick={onSend}><Send className="mr-1 h-3.5 w-3.5" />确认发送</Button>
          <Button size="sm" variant="secondary" className="rounded-xl" disabled={disabled} onClick={onEdit}>编辑文案</Button>
          <Button size="sm" variant="secondary" className="rounded-xl" disabled={disabled} onClick={onSkip}>暂不发送</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function CancelConfirmCard({ title, meta, reason, noun, onSelectReason, onConfirm, onBack, disabled = false }) {
  const reasons = ["需求变更", "时间冲突", "改为异步处理", "等待补充信息"];
  return (
    <Card className={`rounded-2xl border-red-200 bg-red-50/70 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">确认取消{noun}</CardTitle>
        <CardDescription>请确认取消原因。系统会自动通知相关参与人。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <NaturalLanguageHint text="修改原因、返回都属于卡片内操作；只有确认取消时，才会生成完整取消指令。取消后系统会自动通知相关参与人。" />
        <div className="rounded-xl border bg-white p-4 text-slate-700">
          <div className="font-medium text-slate-900">{title}</div>
          <div className="mt-1">{meta}</div>
        </div>
        <div>
          <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">取消原因</div>
          <div className="flex flex-wrap gap-2">
            {reasons.map((item) => (
              <Button key={item} size="sm" variant={reason === item ? "default" : "secondary"} className="rounded-xl" disabled={disabled} onClick={() => onSelectReason(item)}>{item}</Button>
            ))}
          </div>
        </div>
        <div className="rounded-xl border bg-white p-3 text-slate-600">系统将在取消后自动通知相关参与人。</div>
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-xl bg-red-600 hover:bg-red-700" disabled={disabled} onClick={onConfirm}>确认取消</Button>
          <Button variant="secondary" className="rounded-xl" onClick={onBack}>返回</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function FreeSlotCard({ title, description, slots, onChoose, onBack, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-violet-200 bg-violet-50/70 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <Workflow className="h-5 w-5 text-violet-600" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <NaturalLanguageHint text="这里是卡片内选择时间，不会立刻发给 vv助手。等你真正确认创建或预约时，时间参数才会进入执行指令。" />
        <div className="space-y-3">
          {slots.map((slot) => (
            <button key={slot.id} disabled={disabled} onClick={() => onChoose(slot)} className="flex w-full items-center justify-between rounded-xl border bg-white p-4 text-left transition hover:bg-slate-50 disabled:opacity-50">
              <div>
                <div className="font-medium text-slate-900">{slot.label}</div>
                <div className="mt-1 text-xs text-slate-500">{slot.detail}</div>
              </div>
              <Badge variant={slot.confidence === "推荐" ? "default" : "secondary"} className="rounded-full">{slot.confidence}</Badge>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" className="rounded-xl" onClick={onBack}>返回</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function ScheduleCreateForm({ draft, onChange, onConfirm, onBack, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-emerald-200 bg-emerald-50/70 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">新建日程</CardTitle>
        <CardDescription>确认标题、时间、地点和参与人后即可创建。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <NaturalLanguageHint text="点“创建日程”后，会先把标题、时间、地点、参与人整理成一条自然语言创建指令。" />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">日程标题</div>
            <Input value={draft.title} disabled={disabled} onChange={(e) => onChange("title", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">时间</div>
            <Input value={draft.slotLabel} disabled={disabled} onChange={(e) => onChange("slotLabel", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">地点</div>
            <Input value={draft.location} disabled={disabled} onChange={(e) => onChange("location", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">参与人</div>
            <Input value={draft.attendees} disabled={disabled} onChange={(e) => onChange("attendees", e.target.value)} className="rounded-xl bg-white" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-xl" disabled={disabled} onClick={onConfirm}><CalendarPlus className="mr-1 h-4 w-4" />创建日程</Button>
          <Button variant="secondary" className="rounded-xl" onClick={onBack}>返回</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function MeetingForm({ title, description, draft, onChange, onConfirm, onBack, confirmLabel, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-blue-200 bg-blue-50/60 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <NaturalLanguageHint text="点确认后，会先把会议标题、参会人、会议方式、时间等参数转成一条自然语言指令。" />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">会议标题</div>
            <Input value={draft.title} disabled={disabled} onChange={(e) => onChange("title", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">参会人</div>
            <Input value={draft.participants} disabled={disabled} onChange={(e) => onChange("participants", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">会议室 / 方式</div>
            <Input value={draft.room} disabled={disabled} onChange={(e) => onChange("room", e.target.value)} className="rounded-xl bg-white" />
          </div>
          {draft.slotLabel !== undefined && (
            <div className="space-y-2 md:col-span-2">
              <div className="text-xs font-medium uppercase tracking-wide text-slate-500">预约时间</div>
              <Input value={draft.slotLabel} disabled={disabled} onChange={(e) => onChange("slotLabel", e.target.value)} className="rounded-xl bg-white" />
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-xl" disabled={disabled} onClick={onConfirm}>{confirmLabel}</Button>
          <Button variant="secondary" className="rounded-xl" onClick={onBack}>返回</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function MeetingCard({ item, onAction, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">{item.title}</CardTitle>
            <CardDescription className="mt-1 flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" />{item.time}</span>
              <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{item.room}</span>
            </CardDescription>
          </div>
          <Badge variant="outline" className={meetingStatusBadge(item.status)}>{meetingStatusText(item.status)}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-2 text-sm text-slate-600">
          <Users className="mt-0.5 h-4 w-4" />
          <div className="flex flex-wrap gap-2">
            {item.participants.map((person) => <Badge key={person} variant="secondary" className="rounded-full">{person}</Badge>)}
          </div>
        </div>
        <div className="rounded-xl border bg-slate-50 p-3 text-sm text-slate-600">{item.agenda}</div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction("meeting-detail", item)}>查看详情</Button>
          <Button size="sm" variant="secondary" className="rounded-xl" disabled={disabled} onClick={() => onAction("meeting-join", item)}><PlayCircle className="mr-1 h-3.5 w-3.5" />加入会议</Button>
          {item.recordId && <Button size="sm" variant="secondary" className="rounded-xl" disabled={disabled} onClick={() => onAction("meeting-record", item)}><FileText className="mr-1 h-3.5 w-3.5" />会议记录</Button>}
        </div>
      </CardContent>
    </Card>
  );
}

function MeetingDetailCard({ item, onAction, disabled = false }) {
  if (!item) return null;
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">会议详情</CardTitle>
        <CardDescription>你可以继续加入会议、查看会议记录，或者打开关联日程。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="space-y-2 rounded-xl border bg-white p-4 text-slate-700">
          <div><span className="font-medium text-slate-900">标题：</span>{item.title}</div>
          <div><span className="font-medium text-slate-900">时间：</span>{item.time}</div>
          <div><span className="font-medium text-slate-900">方式：</span>{item.room}</div>
          <div><span className="font-medium text-slate-900">参会人：</span>{item.participants.join("、")}</div>
          <div><span className="font-medium text-slate-900">状态：</span>{meetingStatusText(item.status)}</div>
          {item.linkedScheduleId && <div><span className="font-medium text-slate-900">关联日程：</span>已绑定日程模块</div>}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction("meeting-join", item)}>加入会议</Button>
          {item.recordId && <Button size="sm" variant="secondary" className="rounded-xl" disabled={disabled} onClick={() => onAction("meeting-record", item)}>会议记录</Button>}
          {item.linkedScheduleId && <Button size="sm" variant="secondary" className="rounded-xl" disabled={disabled} onClick={() => onAction("linked-schedule", item)}><LinkIcon className="mr-1 h-3.5 w-3.5" />查看关联日程</Button>}
        </div>
      </CardContent>
    </Card>
  );
}

function RecordDetailCard({ record, onAction, disabled = false }) {
  if (!record) return null;
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">会议记录</CardTitle>
        <CardDescription>你可以继续生成摘要，或者发送会议记录。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="space-y-2 rounded-xl border bg-white p-4 text-slate-700">
          <div><span className="font-medium text-slate-900">标题：</span>{record.title}</div>
          <div><span className="font-medium text-slate-900">时间：</span>{record.time}</div>
          <div><span className="font-medium text-slate-900">发言人：</span>{record.speakers.join("、")}</div>
          <div><span className="font-medium text-slate-900">概述：</span>{record.summary}</div>
        </div>
        <div className="rounded-xl border bg-slate-50 p-3 text-sm text-slate-700">
          <div className="font-medium text-slate-900">行动项</div>
          <div className="mt-2 space-y-1">
            {record.actions.map((item) => <div key={item}>• {item}</div>)}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction("record-summary", record)}>生成摘要</Button>
          <Button size="sm" variant="secondary" className="rounded-xl" disabled={disabled} onClick={() => onAction("record-send", record)}>发送记录</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function TodoCard({ item, onAction, disabled = false }) {
  const primaryLabel = canCurrentUserProcessTodo(item) ? "去处理" : "查看详情";
  const primaryAction = "todo-detail";

  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium text-slate-900">{item.title}</div>
          <div className="mt-1 truncate text-xs text-slate-500">
            {item.time} / {item.sender} / {item.owner}
          </div>
        </div>
        <div className="shrink-0">
          <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction(primaryAction, item)}>
            {primaryLabel}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function TodoListCard({ title, description, items, onAction, disabled = false }) {
  return (
    <div className="space-y-3">
      <ChatBubble role="assistant">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium"><ListTodo className="h-4 w-4" />{title}</div>
          <p className="text-sm leading-6 text-slate-700">{description}</p>
        </div>
      </ChatBubble>
      <div className="space-y-3 pl-1">
        {items.map((item) => <TodoCard key={item.id} item={item} onAction={onAction} disabled={disabled} />)}
      </div>
    </div>
  );
}

function TodoDetailCard({ item, onAction, disabled = false }) {
  if (!item) return null;
  const canProcess = canCurrentUserProcessTodo(item);
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">待办详情</CardTitle>
        <CardDescription>系统级待办会汇总审批、事项和抄送信息。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="space-y-2 rounded-xl border bg-white p-4 text-slate-700">
          <div><span className="font-medium text-slate-900">标题：</span>{item.title}</div>
          <div><span className="font-medium text-slate-900">类型：</span>{todoTypeText(item.type)}</div>
          <div><span className="font-medium text-slate-900">状态：</span>{todoStatusText(item.status)}</div>
          <div><span className="font-medium text-slate-900">发起人：</span>{item.sender}</div>
          <div><span className="font-medium text-slate-900">归属：</span>{item.owner}</div>
          {item.type === "approval" && item.approvers?.length > 0 && <div><span className="font-medium text-slate-900">审批人：</span>{item.approvers.join("、")}</div>}
          <div><span className="font-medium text-slate-900">时间：</span>{item.time}</div>
          {item.amount && <div><span className="font-medium text-slate-900">金额：</span>{item.amount}</div>}
          <div><span className="font-medium text-slate-900">说明：</span>{item.detail}</div>
        </div>
        <div className="flex flex-wrap gap-2">
          {canProcess && item.type === "approval" && (
            <>
              <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction("todo-approve", item)}>同意审批</Button>
              <Button size="sm" variant="outline" className="rounded-xl text-red-600" disabled={disabled} onClick={() => onAction("todo-reject", item)}>拒绝审批</Button>
            </>
          )}
          {canProcess && item.type === "task" && (
            <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction("todo-complete", item)}>标记已处理</Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function MailCard({ item, onAction, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium text-slate-900">{item.subject}</div>
          <div className="mt-1 truncate text-xs text-slate-500">{item.time} / {item.sender} / {item.status === "unread" ? "未读" : "已读"}</div>
        </div>
        <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction("mail-detail", item)}>
          查看详情
        </Button>
      </CardContent>
    </Card>
  );
}

function MailListCard({ title, description, items, onAction, disabled = false }) {
  return (
    <div className="space-y-3">
      <ChatBubble role="assistant">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium"><Mail className="h-4 w-4" />{title}</div>
          <p className="text-sm leading-6 text-slate-700">{description}</p>
        </div>
      </ChatBubble>
      <div className="space-y-3 pl-1">
        {items.map((item) => <MailCard key={item.id} item={item} onAction={onAction} disabled={disabled} />)}
      </div>
    </div>
  );
}

function MailDetailCard({ item, disabled = false }) {
  if (!item) return null;
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">邮件详情</CardTitle>
        <CardDescription>这里展示收件箱邮件的完整内容。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="space-y-2 rounded-xl border bg-white p-4 text-slate-700">
          <div><span className="font-medium text-slate-900">主题：</span>{item.subject}</div>
          <div><span className="font-medium text-slate-900">发件人：</span>{item.sender}</div>
          <div><span className="font-medium text-slate-900">收件人：</span>{item.recipients.join("、")}</div>
          {item.cc.length > 0 && <div><span className="font-medium text-slate-900">抄送：</span>{item.cc.join("、")}</div>}
          <div><span className="font-medium text-slate-900">时间：</span>{item.time}</div>
        </div>
        <div className="rounded-xl border bg-slate-50 p-4 text-slate-700">{item.body}</div>
      </CardContent>
    </Card>
  );
}

function MailComposeForm({ draft, onChange, onConfirm, onBack, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-blue-200 bg-blue-50/60 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">新建邮件</CardTitle>
        <CardDescription>确认收件人、主题和正文后即可发送。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <NaturalLanguageHint text="点击发送后，会先把收件人、抄送、主题和正文整理成一条自然语言邮件指令。" />
        <div className="grid gap-3">
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">收件人</div>
            <Input value={draft.to} disabled={disabled} onChange={(e) => onChange("to", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">抄送</div>
            <Input value={draft.cc} disabled={disabled} onChange={(e) => onChange("cc", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">主题</div>
            <Input value={draft.subject} disabled={disabled} onChange={(e) => onChange("subject", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">正文</div>
            <textarea value={draft.body} disabled={disabled} onChange={(e) => onChange("body", e.target.value)} className="min-h-28 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none ring-0" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-xl" disabled={disabled} onClick={onConfirm}>发送邮件</Button>
          <Button variant="secondary" className="rounded-xl" onClick={onBack}>返回</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function DocCard({ item, onAction, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium text-slate-900">{item.title}</div>
          <div className="mt-1 truncate text-xs text-slate-500">{item.updatedAt} / {item.owner} / {item.location}</div>
        </div>
        <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction("doc-detail", item)}>
          查看详情
        </Button>
      </CardContent>
    </Card>
  );
}

function DocListCard({ title, description, items, onAction, disabled = false }) {
  return (
    <div className="space-y-3">
      <ChatBubble role="assistant">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium"><File className="h-4 w-4" />{title}</div>
          <p className="text-sm leading-6 text-slate-700">{description}</p>
        </div>
      </ChatBubble>
      <div className="space-y-3 pl-1">
        {items.map((item) => <DocCard key={item.id} item={item} onAction={onAction} disabled={disabled} />)}
      </div>
    </div>
  );
}

function DocDetailCard({ item, disabled = false }) {
  if (!item) return null;
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">文档详情</CardTitle>
        <CardDescription>这里展示文档的归属、位置和内容摘要。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="space-y-2 rounded-xl border bg-white p-4 text-slate-700">
          <div><span className="font-medium text-slate-900">标题：</span>{item.title}</div>
          <div><span className="font-medium text-slate-900">创建者：</span>{item.owner}</div>
          <div><span className="font-medium text-slate-900">位置：</span>{item.location}</div>
          <div><span className="font-medium text-slate-900">权限：</span>{item.access}</div>
          <div><span className="font-medium text-slate-900">最近更新：</span>{item.updatedAt}</div>
        </div>
        <div className="rounded-xl border bg-slate-50 p-4 text-slate-700">{item.summary}</div>
      </CardContent>
    </Card>
  );
}

function DriveCard({ item, onAction, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-slate-200 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-medium text-slate-900">{item.name}</div>
          <div className="mt-1 truncate text-xs text-slate-500">{item.updatedAt} / {item.type} / {item.size}</div>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button size="sm" variant="secondary" className="rounded-xl" disabled={disabled} onClick={() => onAction("drive-download", item)}>
            下载
          </Button>
          <Button size="sm" className="rounded-xl" disabled={disabled} onClick={() => onAction("drive-share", item)}>
            共享
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function DriveListCard({ title, description, items, onAction, disabled = false }) {
  return (
    <div className="space-y-3">
      <ChatBubble role="assistant">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium"><FolderKanban className="h-4 w-4" />{title}</div>
          <p className="text-sm leading-6 text-slate-700">{description}</p>
        </div>
      </ChatBubble>
      <div className="space-y-3 pl-1">
        {items.map((item) => <DriveCard key={item.id} item={item} onAction={onAction} disabled={disabled} />)}
      </div>
    </div>
  );
}

function DriveUploadForm({ draft, onChange, onConfirm, onBack, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-blue-200 bg-blue-50/60 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">上传文件</CardTitle>
        <CardDescription>确认文件名、目录和文件类型后即可上传。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <NaturalLanguageHint text="点击上传后，会先把文件名、目录和文件类型整理成一条上传指令。" />
        <div className="grid gap-3">
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">文件名</div>
            <Input value={draft.name} disabled={disabled} onChange={(e) => onChange("name", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">目录</div>
            <Input value={draft.directory} disabled={disabled} onChange={(e) => onChange("directory", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">文件类型</div>
            <Input value={draft.fileType} disabled={disabled} onChange={(e) => onChange("fileType", e.target.value)} className="rounded-xl bg-white" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-xl" disabled={disabled} onClick={onConfirm}>上传文件</Button>
          <Button variant="secondary" className="rounded-xl" onClick={onBack}>返回</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function DriveShareForm({ item, draft, onChange, onConfirm, onBack, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-blue-200 bg-blue-50/60 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">共享文件</CardTitle>
        <CardDescription>确认共享对象和权限后即可发送共享。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <NaturalLanguageHint text="点击共享后，会先把文件对象、共享对象和权限整理成一条共享指令。" />
        <div className="rounded-xl border bg-white p-3 text-slate-700">当前文件：{item.name}</div>
        <div className="grid gap-3">
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">共享对象</div>
            <Input value={draft.recipients} disabled={disabled} onChange={(e) => onChange("recipients", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">权限</div>
            <Input value={draft.permission} disabled={disabled} onChange={(e) => onChange("permission", e.target.value)} className="rounded-xl bg-white" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-xl" disabled={disabled} onClick={onConfirm}>共享文件</Button>
          <Button variant="secondary" className="rounded-xl" onClick={onBack}>返回</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function ApprovalCreateForm({ draft, onChange, onConfirm, onBack, disabled = false }) {
  return (
    <Card className={`rounded-2xl border-blue-200 bg-blue-50/60 shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <CardTitle className="text-base">发起审批</CardTitle>
        <CardDescription>待办域会承接系统级审批，提交后会进入统一待办流。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <NaturalLanguageHint text="确认发起后，会把审批标题、模板、审批人、抄送、金额和说明整理成一条审批指令。" />
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">审批标题</div>
            <Input value={draft.title} disabled={disabled} onChange={(e) => onChange("title", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">审批模板</div>
            <Input value={draft.template} disabled={disabled} onChange={(e) => onChange("template", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">审批人</div>
            <Input value={draft.approvers} disabled={disabled} onChange={(e) => onChange("approvers", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">抄送</div>
            <Input value={draft.cc} disabled={disabled} onChange={(e) => onChange("cc", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">金额</div>
            <Input value={draft.amount} disabled={disabled} onChange={(e) => onChange("amount", e.target.value)} className="rounded-xl bg-white" />
          </div>
          <div className="space-y-2 md:col-span-2">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">审批说明</div>
            <Input value={draft.detail} disabled={disabled} onChange={(e) => onChange("detail", e.target.value)} className="rounded-xl bg-white" />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="rounded-xl" disabled={disabled} onClick={onConfirm}>发起审批</Button>
          <Button variant="secondary" className="rounded-xl" onClick={onBack}>返回</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function SuccessCard({ title, description, summary, tone = "emerald", actions = [], disabled = false }) {
  const toneClass = tone === "red" ? "border-red-200 bg-red-50/70" : "border-emerald-200 bg-emerald-50/70";
  const iconTone = tone === "red" ? "text-red-600" : "text-emerald-600";
  return (
    <Card className={`rounded-2xl ${toneClass} shadow-sm ${disabled ? "opacity-50 grayscale" : ""}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <CheckCircle2 className={`h-5 w-5 ${iconTone}`} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="rounded-xl border bg-white p-4 text-slate-700">{summary}</div>
        {actions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {actions.map((action) => (
              <Button key={action.label} size="sm" variant={action.variant || "secondary"} disabled={disabled} className="rounded-xl" onClick={action.onClick}>{action.label}</Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function MessageRenderer(props) {
  const { message } = props;
  const disabled = props.isConsumed;
  const consume = () => props.onConsumeCard?.(message.id);
  const consumeThen = (fn) => (...args) => {
    consume();
    return fn?.(...args);
  };
  if (message.role === "user") {
    const commandHint = message.commandHint ?? inferUserCommand(message.text);
    const isRecognizing = Boolean(message.isRecognizing);
    const showCommandHint = message.showCommandHint ?? Boolean(commandHint);
    return (
      <div className="flex flex-col items-end gap-1">
        <ChatBubble role="user">
          <p className="max-w-full text-sm leading-7 whitespace-pre-wrap break-words [overflow-wrap:anywhere] [word-break:normal]">{message.text}</p>
        </ChatBubble>
        {isRecognizing && (
          <div className="max-w-[92%] px-2 text-right text-[11px] leading-5 text-slate-400">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-500 [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-400 [animation-delay:180ms]" />
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-300 [animation-delay:360ms]" />
              </span>
              正在解析用户意图并生成执行指令...
            </span>
          </div>
        )}
        {commandHint && showCommandHint && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="max-w-[92%] px-2 text-right font-mono text-[11px] leading-5 text-slate-400 break-all"
          >
            {commandHint}
          </motion.div>
        )}
      </div>
    );
  }

  if (message.type === "intro") return <IntroMessage text={message.text} />;
  if (message.type === "assistant-text") return <AssistantText text={message.text} />;
  if (message.type === "schedule-agenda") return <ScheduleAgendaCard items={props.scheduleItems.filter((item) => item.dateLabel === "今天")} onAction={consumeThen(props.onAction)} disabled={disabled} />;
  if (message.type === "schedule-detail") return <ScheduleDetailCard item={message.item} onAction={consumeThen(props.onAction)} disabled={disabled} />;
  if (message.type === "choice") return <ChoiceCard title={message.title} description={message.description} items={message.items} onPick={consumeThen(message.onPick)} disabled={disabled} />;
  if (message.type === "schedule-edit") return <ScheduleEditForm draft={message.draft} item={message.item} onChange={props.onScheduleEditChange} onConfirm={consumeThen(props.onScheduleEditConfirm)} onCancel={props.onScheduleEditBack} disabled={disabled} />;
  if (message.type === "notify-draft") return <NotifyDraftCard text={message.text} targetText={message.targetText} onSend={consumeThen(props.onNotifySend)} onSkip={props.onNotifySkip} onEdit={props.onNotifyEdit} disabled={disabled} />;
  if (message.type === "cancel-confirm") return <CancelConfirmCard title={message.title} meta={message.meta} noun={message.noun} reason={message.reason} onSelectReason={props.onCancelReason} onConfirm={consumeThen(props.onCancelConfirm)} onBack={props.onCancelBack} disabled={disabled} />;
  if (message.type === "free-slots") return <FreeSlotCard title={message.title} description={message.description} slots={message.slots} onChoose={consumeThen(props.onChooseSlot)} onBack={props.onFreeSlotBack} disabled={disabled} />;
  if (message.type === "schedule-create") return <ScheduleCreateForm draft={message.draft} onChange={props.onScheduleCreateChange} onConfirm={consumeThen(props.onScheduleCreateConfirm)} onBack={props.onScheduleCreateBack} disabled={disabled} />;
  if (message.type === "meeting-form") return <MeetingForm title={message.title} description={message.description} draft={message.draft} onChange={props.onMeetingFormChange} onConfirm={consumeThen(props.onMeetingFormConfirm)} onBack={props.onMeetingFormBack} confirmLabel={message.confirmLabel} disabled={disabled} />;
  if (message.type === "meeting-detail") return <MeetingDetailCard item={message.item} onAction={consumeThen(props.onAction)} disabled={disabled} />;
  if (message.type === "record-detail") return <RecordDetailCard record={message.record} onAction={consumeThen(props.onAction)} disabled={disabled} />;
  if (message.type === "todo-list") return <TodoListCard title={message.title} description={message.description} items={message.items} onAction={consumeThen(props.onAction)} disabled={disabled} />;
  if (message.type === "todo-detail") return <TodoDetailCard item={message.item} onAction={consumeThen(props.onAction)} disabled={disabled} />;
  if (message.type === "mail-list") return <MailListCard title={message.title} description={message.description} items={message.items} onAction={consumeThen(props.onAction)} disabled={disabled} />;
  if (message.type === "mail-detail") return <MailDetailCard item={message.item} disabled={disabled} />;
  if (message.type === "mail-compose") return <MailComposeForm draft={message.draft} onChange={props.onMailDraftChange} onConfirm={consumeThen(props.onMailCreateConfirm)} onBack={props.onMailCreateBack} disabled={disabled} />;
  if (message.type === "drive-list") return <DriveListCard title={message.title} description={message.description} items={message.items} onAction={consumeThen(props.onAction)} disabled={disabled} />;
  if (message.type === "drive-upload") return <DriveUploadForm draft={message.draft} onChange={props.onDriveUploadDraftChange} onConfirm={consumeThen(props.onDriveUploadConfirm)} onBack={props.onDriveUploadBack} disabled={disabled} />;
  if (message.type === "drive-share") return <DriveShareForm item={message.item} draft={message.draft} onChange={props.onDriveShareDraftChange} onConfirm={consumeThen(props.onDriveShareConfirm)} onBack={props.onDriveShareBack} disabled={disabled} />;
  if (message.type === "doc-list") return <DocListCard title={message.title} description={message.description} items={message.items} onAction={consumeThen(props.onAction)} disabled={disabled} />;
  if (message.type === "doc-detail") return <DocDetailCard item={message.item} disabled={disabled} />;
  if (message.type === "approval-create") return <ApprovalCreateForm draft={message.draft} onChange={props.onApprovalDraftChange} onConfirm={consumeThen(props.onApprovalCreateConfirm)} onBack={props.onApprovalCreateBack} disabled={disabled} />;
  if (message.type === "success") return <SuccessCard title={message.title} description={message.description} summary={message.summary} tone={message.tone} actions={message.actions.map((action) => ({ ...action, onClick: consumeThen(action.onClick) }))} disabled={disabled} />;
  return null;
}

function PipelineStrip({ activeStage }) {
  const stages = [
    { key: "human", label: "人", icon: User },
    { key: "intent", label: "自然语言指令", icon: Wand2 },
    { key: "ai", label: "AI识别意图识别", icon: Cpu },
    { key: "tool", label: "AI下达CLI指令", icon: Boxes },
    { key: "system", label: "系统API返回", icon: Database },
    { key: "replay", label: "GUI 回显", icon: PanelTop },
    { key: "human-loop", label: "人", icon: User },
  ];

  return (
    <div className="rounded-2xl border bg-slate-50 p-3">
      <div className="text-[11px] uppercase tracking-wide text-slate-500">实施链路</div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        {stages.map((stage, index) => {
          const Icon = stage.icon;
          const active = activeStage === stage.key;
          const isLastLoop = stage.key === "human-loop";
          return (
            <React.Fragment key={stage.key}>
              {isLastLoop && <span className="text-sm leading-none text-slate-400">➡️</span>}
              <div className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${active ? "bg-blue-600 text-white" : "border bg-white text-slate-600"}`}>
                <Icon className="h-3.5 w-3.5" />
                {stage.label}
              </div>
              {index < stages.length - 1 && !isLastLoop && <ArrowRight className="h-3.5 w-3.5 text-slate-400" />}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const idRef = useRef(10);
  const traceRef = useRef(10);
  const logRef = useRef(10);

  const [activeDomain, setActiveDomain] = useState("general");
  const [domainOrder, setDomainOrder] = useState(defaultDomainOrder);
  const [draggingDomain, setDraggingDomain] = useState(null);
  const [scheduleItems, setScheduleItems] = useState(sortByStart(scheduleSeed));
  const [meetingItems, setMeetingItems] = useState(meetingSeed);
  const [recordItems] = useState(recordSeed);
  const [todoItems, setTodoItems] = useState(todoSeed);
  const [mailItems, setMailItems] = useState(mailSeed);
  const [driveItems, setDriveItems] = useState(driveSeed);
  const [docItems] = useState(docsSeed);
  const sessionsRef = useRef(Object.fromEntries(defaultDomainOrder.map((domain) => [domain, createInitialSession(domain)])));
  const [messages, setMessages] = useState(sessionsRef.current.general.messages);
  const [input, setInput] = useState(sessionsRef.current.general.input);
  const [currentTask, setCurrentTask] = useState(sessionsRef.current.general.currentTask);
  const [lastCommand, setLastCommand] = useState(sessionsRef.current.general.lastCommand);
  const [activeFlow, setActiveFlow] = useState(sessionsRef.current.general.activeFlow);
  const [toolLog, setToolLog] = useState(sessionsRef.current.general.toolLog);
  const [contextTrace, setContextTrace] = useState(sessionsRef.current.general.contextTrace);
  const [contextBus, setContextBus] = useState(sessionsRef.current.general.contextBus);
  const [activeStage, setActiveStage] = useState(sessionsRef.current.general.activeStage);
  const [selectedSummary, setSelectedSummary] = useState(sessionsRef.current.general.selectedSummary);
  const [draftSummary, setDraftSummary] = useState(sessionsRef.current.general.draftSummary);
  const [activeCompany, setActiveCompany] = useState(companyOptions[0]);
  const [consumedMessageIds, setConsumedMessageIds] = useState(new Set(sessionsRef.current.general.consumedMessageIds || []));

  const activeDomainConfig = domainRegistry[activeDomain];
  const currentActions = activeDomainConfig?.actions || [];
  const currentExamples = naturalLanguageExamples[activeDomain] || [];
  const scheduleCountToday = scheduleItems.filter((item) => item.dateLabel === "今天").length;
  const scheduleAttentionCount = scheduleItems.filter((item) => item.status === "attention").length;
  const scheduleFutureCount = scheduleItems.filter((item) => item.dateLabel !== "今天").length;
  const meetingLiveCount = meetingItems.filter((item) => item.status === "live").length;
  const meetingScheduledCount = meetingItems.filter((item) => item.status === "scheduled").length;
  const meetingRecordCount = recordItems.length;
  const todoPendingCount = todoItems.filter((item) => canCurrentUserProcessTodo(item)).length;
  const todoDoneCount = todoItems.filter((item) => item.status === "done").length;
  const todoCcCount = todoItems.filter((item) => item.status === "cc").length;
  const todoInitiatedCount = todoItems.filter((item) => isTodoInitiatedByCurrentUser(item)).length;
  const mailInboxCount = mailItems.filter((item) => item.folder === "inbox").length;
  const mailUnreadCount = mailItems.filter((item) => item.folder === "inbox" && item.status === "unread").length;
  const mailTodayCount = mailItems.filter((item) => item.time.includes("今天")).length;
  const driveMyCount = driveItems.length;
  const driveSharedCount = driveItems.filter((item) => item.sharedWith.length > 0).length;
  const driveRecentCount = driveItems.filter((item) => item.updatedAt.includes("今天")).length;
  const docsAllCount = docItems.length;
  const docsCreatedCount = docItems.filter((item) => item.owner === CURRENT_USER).length;
  const docsSharedCount = docItems.filter((item) => item.sharedWithMe).length;
  const docsFavoriteCount = docItems.filter((item) => item.favorite).length;
  const scrollBottomRef = useRef(null);

  useEffect(() => {
    scrollBottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const snapshotCurrentSession = () => ({
    messages,
    input,
    currentTask,
    lastCommand,
    activeFlow,
    toolLog,
    contextTrace,
    contextBus,
    activeStage,
    selectedSummary,
    draftSummary,
    consumedMessageIds: Array.from(consumedMessageIds),
  });

  const loadSession = (session) => {
    setMessages(session.messages);
    setInput(session.input);
    setCurrentTask(session.currentTask);
    setLastCommand(session.lastCommand);
    setActiveFlow(session.activeFlow);
    setToolLog(session.toolLog);
    setContextTrace(session.contextTrace);
    setContextBus(session.contextBus);
    setActiveStage(session.activeStage);
    setSelectedSummary(session.selectedSummary);
    setDraftSummary(session.draftSummary);
    setConsumedMessageIds(new Set(session.consumedMessageIds || []));
  };

  const switchDomain = (domain) => {
    if (domain === activeDomain) return;
    sessionsRef.current[activeDomain] = snapshotCurrentSession();
    setActiveDomain(domain);
    loadSession(sessionsRef.current[domain]);
  };

  const moveDomain = (sourceDomain, targetDomain) => {
    if (!sourceDomain || !targetDomain || sourceDomain === targetDomain) return;
    setDomainOrder((prev) => {
      const next = [...prev];
      const from = next.indexOf(sourceDomain);
      const to = next.indexOf(targetDomain);
      if (from === -1 || to === -1) return prev;
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
  };

  const nextId = () => `m${idRef.current++}`;
  const nextTraceId = () => `t${traceRef.current++}`;
  const nextLogId = () => `l${logRef.current++}`;

  const addTrace = (stage, detail) => {
    setContextTrace((prev) => [{ id: nextTraceId(), stage, detail }, ...prev].slice(0, 12));
  };

  const addToolLog = (label, detail) => {
    setToolLog((prev) => [...prev, { id: nextLogId(), label, detail }].slice(-12));
  };

  const patchContext = (patch) => {
    setContextBus((prev) => ({ ...prev, ...patch }));
  };

  const pushUser = (text, source = "对话输入", extra = {}) => {
    const id = extra.id || nextId();
    setMessages((prev) => [...prev, { id, role: "user", text, source, ...extra }]);
    return id;
  };

  const pushAssistant = (message) => {
    setMessages((prev) => [...prev, { id: nextId(), role: "assistant", ...message }]);
  };

  const updateLastAssistantMessage = (updater) => {
    setMessages((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i >= 0; i -= 1) {
        if (next[i].role === "assistant") {
          next[i] = updater(next[i]);
          break;
        }
      }
      return next;
    });
  };

  const updateMessageById = (messageId, updater) => {
    setMessages((prev) => prev.map((message) => (message.id === messageId ? updater(message) : message)));
  };

  const setSemanticPacket = (source, intent, object, why, next) => {
    patchContext({ semanticPacket: { source, intent, object, why, next } });
  };

  const setToolPacket = (layer, command, inputSummary, outputSummary, next) => {
    patchContext({ toolPacket: { layer, command, inputSummary, outputSummary, next } });
    setActiveStage("tool");
  };

  const setReplayDecision = (cardType, reason, contextUsed, next) => {
    patchContext({ replayDecision: { cardType, reason, contextUsed, next } });
    setActiveStage("replay");
  };

  const consumeMessageCard = (messageId) => {
    setConsumedMessageIds((prev) => {
      if (prev.has(messageId)) return prev;
      const next = new Set(prev);
      next.add(messageId);
      return next;
    });
  };

  const registerTrigger = (intent, source) => {
    setActiveStage("human");
    patchContext({
      originalIntent: intent,
      triggerSource: source,
      triggerAction: intent,
      parsedIntent: "AI 正在识别",
      nextAction: "等待 AI 解析并选择执行路径",
    });
    setSemanticPacket(source, intent, "待识别", "把用户输入或 GUI 点击统一成语义动作，再交给 AI 处理。", "读取上下文并判断任务、对象与缺失信息。");
    addTrace("用户触发", `${source}：${intent}`);
  };

  const buildChoiceItems = (items, metaBuilder) => items.map((item) => ({ id: item.id, title: item.title, meta: metaBuilder(item), raw: item }));

  const updateLinkedMeetingFromSchedule = (scheduleItem) => {
    if (!scheduleItem.linkedMeetingId) return;
    setMeetingItems((prev) => prev.map((meeting) => {
      if (meeting.id !== scheduleItem.linkedMeetingId) return meeting;
      return {
        ...meeting,
        time: `${scheduleItem.dateLabel} ${scheduleItem.start} - ${scheduleItem.end}`,
        start: scheduleItem.start,
        end: scheduleItem.end,
      };
    }));
  };

  const markLinkedMeetingCancelled = (scheduleItem) => {
    if (!scheduleItem.linkedMeetingId) return;
    setMeetingItems((prev) => prev.map((meeting) => meeting.id === scheduleItem.linkedMeetingId ? { ...meeting, status: "cancelled" } : meeting));
  };

  const openTodaySchedules = () => {
    const todayCount = scheduleItems.filter((item) => item.dateLabel === "今天").length;
    const attentionCount = scheduleItems.filter((item) => item.status === "attention").length;
    setCurrentTask("查询今日日程");
    setLastCommand(scheduleCommands.agenda);
    setActiveFlow({ type: "schedule-agenda" });
    setSelectedSummary("今天的主日历");
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", "识别为查询任务，优先走日程 Shortcut。");
    addToolLog("执行 Shortcut", scheduleCommands.agenda);
    patchContext({
      parsedIntent: "查询今天的日程列表",
      resolvedObject: "今天的主日历",
      fetchedFacts: [`今天共有 ${todayCount} 条日程`, `其中 ${attentionCount} 条待处理`],
      missingInfo: ["无"],
      executionPlan: `Shortcut → ${scheduleCommands.agenda}`,
      renderPlan: "时间轴日程卡片",
      nextAction: "查看详情 / 修改日程 / 取消日程 / 通知参与人",
      systemResult: "系统已返回今天的日程列表",
    });
    setToolPacket("Shortcut", scheduleCommands.agenda, "输入：today。", `输出：今天 ${todayCount} 条日程对象。`, "根据任务类型，回显时间轴日程卡片。");
    addTrace("系统返回", `拿到今天的日程数据，共 ${todayCount} 条。`);
    setReplayDecision("时间轴日程卡片", "用户需要先看全局安排。", "原始意图、今天日期、日程列表、状态字段。", "从每张日程卡片继续进入详情、修改、取消或通知。");
    addTrace("GUI 回显", "渲染时间轴日程卡片。");
    pushAssistant({ type: "schedule-agenda" });
  };

  const openScheduleDetail = (item) => {
    setCurrentTask(`查看日程详情 · ${item.title}`);
    setLastCommand(scheduleCommands.detail);
    setActiveFlow({ type: "schedule-detail", id: item.id });
    setSelectedSummary(`${item.title}（${item.time}）`);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `锁定对象“${item.title}”，准备读取日程详情。`);
    addToolLog("读取日程详情", `${item.title} · ${scheduleCommands.detail}`);
    patchContext({
      parsedIntent: "查询日程详情",
      resolvedObject: `${item.title}（${item.time}）`,
      fetchedFacts: [`时间：${item.time}`, `地点：${item.location}`, `参与人：${item.attendees.join("、")}`],
      missingInfo: ["无"],
      executionPlan: `API Command → ${scheduleCommands.detail}`,
      renderPlan: "日程详情卡片",
      nextAction: "修改日程 / 通知参与人 / 取消日程",
      systemResult: "系统已返回该日程的完整详情",
    });
    setToolPacket("API Command", scheduleCommands.detail, `输入：event_id=${item.id}`, `输出：日程 ${item.title} 的完整详情对象。`, "将原始详情数据组织成日程详情卡片。");
    addTrace("系统返回", `返回日程详情：${item.title}。`);
    setReplayDecision("日程详情卡片", "当前最关心的是单个日程对象的完整状态。", "当前对象 ID、详情字段、触发动作=查看详情。", "从详情卡片继续进入修改、通知或取消。");
    addTrace("GUI 回显", "渲染日程详情卡片。");
    pushAssistant({ type: "schedule-detail", item });
  };

  const startScheduleSelect = (mode) => {
    const candidates = scheduleItems.filter((item) => item.dateLabel === "今天" && item.status !== "cancelled");
    setCurrentTask(mode === "edit" ? "识别待修改日程" : "识别待取消日程");
    setLastCommand(scheduleCommands.detail);
    setActiveFlow({ type: "select-schedule", mode, candidateIds: candidates.map((item) => item.id) });
    setSelectedSummary(candidates.length ? `${candidates.length} 个候选日程` : "未找到候选日程");
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", "检测到存在多个候选日程，需要先选定对象。");
    addToolLog("歧义消解", `找到 ${candidates.length} 个候选日程`);
    patchContext({
      parsedIntent: mode === "edit" ? "修改一个已有日程" : "取消一个已有日程",
      resolvedObject: candidates.length ? `匹配到 ${candidates.length} 个候选日程` : "未命中对象",
      fetchedFacts: candidates.map((item) => `${item.title} · ${item.time}`),
      missingInfo: ["等待用户通过卡片点选或自然语言指定一个候选日程"],
      executionPlan: `先查对象 → 再进入 ${mode === "edit" ? scheduleCommands.edit : scheduleCommands.cancel}`,
      renderPlan: "候选日程选择卡片",
      nextAction: "点击候选日程，或直接回复候选日程名称",
      systemResult: candidates.length ? "系统已返回候选日程列表" : "未找到候选日程",
    });
    setToolPacket("API Command / Search", scheduleCommands.detail, "输入：今天下午 + 包含李四的日程。", `输出：${candidates.length} 个候选对象。`, "先消除歧义，再进入写操作。");
    setReplayDecision("候选日程卡片", "用户意图明确，但对象不唯一。", "时间条件、参与人条件、今日日程集合。", "选定对象后继续进入修改或取消流程。");
    pushAssistant({ type: "assistant-text", text: candidates.length ? "我找到多个相关日程，请先选一个。你也可以直接回复日程名称。" : "没有找到符合条件的日程。" });
    if (candidates.length) {
      pushAssistant({
        type: "choice",
        title: "候选日程",
        description: "请选择你要操作的那一条日程。",
        items: buildChoiceItems(candidates, (item) => `${item.time} · ${item.location}`),
        onPick: (choice) => {
          const selected = choice.raw || candidates.find((item) => item.id === choice.id);
          if (!selected) return;
          chooseScheduleCandidate(selected, mode);
        },
      });
    }
  };

  const chooseScheduleCandidate = (item, mode) => {
    if (!item) return;
    setActiveStage("intent");
    addTrace("用户决策", `从候选日程中选中了“${item.title}”。`);
    addToolLog("已选中对象", `${item.title} · 进入${mode === "edit" ? "修改" : "取消"}流程`);
    patchContext({
      resolvedObject: `${item.title}（${item.time}）`,
      fetchedFacts: [`候选对象已确定：${item.title}`, `时间：${item.time}`],
      missingInfo: mode === "edit" ? ["等待用户调整时间、地点或提醒"] : ["等待确认取消原因与通知策略"],
      nextAction: mode === "edit" ? "进入日程编辑表单" : "进入取消确认",
      systemResult: "歧义已消解，接下来进入具体操作流程",
    });
    if (mode === "edit") {
      startScheduleEdit(item);
    } else {
      startScheduleCancel(item);
    }
  };

  const startScheduleEdit = (item) => {
    const draft = { title: item.title, location: item.location, start: item.start, end: item.end, reminder: item.reminder };
    setCurrentTask(`修改日程 · ${item.title}`);
    setLastCommand(scheduleCommands.edit);
    setActiveFlow({ type: "schedule-edit", id: item.id, draft });
    setSelectedSummary(`${item.title}（${item.time}）`);
    setDraftSummary(`${draft.title} · ${draft.start}-${draft.end}`);
    setActiveStage("ai");
    addTrace("AI 编排", `进入日程修改流程，基于“${item.title}”生成编辑草稿。`);
    addToolLog("进入编辑表单", `${item.title} · 等待补参`);
    patchContext({
      parsedIntent: "修改日程对象",
      resolvedObject: `${item.title}（${item.time}）`,
      fetchedFacts: [`原始时间：${item.time}`, `原始地点：${item.location}`, `提醒：${item.reminder}`],
      missingInfo: ["等待用户确认新的时间 / 地点 / 提醒"],
      executionPlan: `补齐表单后直接执行 → ${scheduleCommands.edit}`,
      renderPlan: "日程编辑表单",
      nextAction: "确认修改日程",
      systemResult: "当前仍在本地编排草稿，尚未执行写操作",
    });
    setReplayDecision("日程编辑表单", "系统缺少可执行写操作所需的最终参数。", "当前对象、已有字段、缺失参数集合。", "让用户补齐字段后直接确认修改。");
    pushAssistant({ type: "schedule-edit", item, draft });
  };

  const updateScheduleEditDraft = (field, value) => {
    setActiveStage("intent");
    setActiveFlow((prev) => {
      if (prev.type !== "schedule-edit") return prev;
      const draft = { ...prev.draft, [field]: value };
      setDraftSummary(`${draft.title} · ${draft.start}-${draft.end}`);
      updateLastAssistantMessage((message) => (message.type === "schedule-edit" ? { ...message, draft } : message));
      patchContext({
        fetchedFacts: [`编辑标题：${draft.title}`, `编辑时间：${createRange(draft.start, draft.end)}`, `编辑地点：${draft.location}`],
        missingInfo: ["确认后即可直接修改"],
        nextAction: "确认修改日程",
        systemResult: "AI 已接收来自表单的新参数，正在维护最新草稿上下文",
      });
      return { ...prev, draft };
    });
  };

  const backToScheduleEdit = () => {
    if (activeFlow.type !== "schedule-edit") return;
    setActiveFlow({ type: "idle" });
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("流程回退", "用户放弃本次日程修改。");
    addToolLog("退出修改", "放弃本次日程修改");
    patchContext({
      missingInfo: ["无"],
      nextAction: "继续浏览日程或发起其他任务",
      systemResult: "不会执行本次日程修改",
    });
    pushAssistant({ type: "assistant-text", text: "好的，这次先不修改日程。" });
  };

  const executeScheduleEdit = (item, draft) => {
    const updated = {
      ...item,
      title: draft.title,
      location: draft.location,
      start: draft.start,
      end: draft.end,
      time: createRange(draft.start, draft.end),
      reminder: draft.reminder,
      status: "confirmed",
    };
    setScheduleItems((prev) => sortByStart(prev.map((entry) => (entry.id === updated.id ? updated : entry))));
    updateLinkedMeetingFromSchedule(updated);
    setCurrentTask(`修改完成 · ${updated.title}`);
    setLastCommand(scheduleCommands.edit);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(`${updated.title}（${updated.time}）`);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `确认执行日程修改，写入对象“${updated.title}”。`);
    addToolLog("执行写操作", `${updated.title} · ${scheduleCommands.edit}`);
    addToolLog("系统通知", `${updated.title} · 已自动通知 ${updated.attendees.join("、")}`);
    patchContext({
      parsedIntent: "日程修改已完成",
      resolvedObject: `${updated.title}（${updated.time}）`,
      fetchedFacts: [`最新时间：${updated.time}`, `最新地点：${updated.location}`, `提醒：${updated.reminder}`, `已自动通知参与人：${updated.attendees.join("、")}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${scheduleCommands.edit}`,
      renderPlan: "成功卡片",
      nextAction: "查看详情",
      systemResult: "系统已更新日程对象，并自动通知相关参与人",
    });
    setToolPacket("API Command", scheduleCommands.edit, `输入：event_id=${updated.id} + 新时间/地点/提醒。`, `输出：日程对象已更新为 ${updated.time}，并已自动通知参与人。`, "结果直接收束成成功卡片。");
    setReplayDecision("成功卡片", "修改完成后，用户最需要的是确定性结果。通知由系统自动完成，不再额外确认。", "更新后的对象、参与人列表、修改类型。", "可继续查看日程详情。");
    pushAssistant({
      type: "success",
      title: "日程修改成功",
      description: "日历已经更新，并已自动通知参与人。",
      summary: `${updated.title} 已更新为 ${updated.time}，提醒为 ${updated.reminder}。系统已自动通知 ${updated.attendees.join("、")}。`,
      actions: [
        { label: "查看详情", onClick: () => runActionWithContext(`查看“${updated.title}”详情`, "结果卡片按钮", () => openScheduleDetail(updated)) },
      ],
    });
  };

  const confirmScheduleEdit = () => {
    if (activeFlow.type !== "schedule-edit") return;
    const item = scheduleItems.find((entry) => entry.id === activeFlow.id);
    if (!item) return;
    executeScheduleEdit(item, activeFlow.draft);
  };

  const openNotifyDraftForSchedule = (item, text) => {
    setCurrentTask(`通知参与人 · ${item.title}`);
    setLastCommand(scheduleCommands.notify);
    setActiveFlow({ type: "notify", targetType: "schedule", itemId: item.id, text, targetText: item.attendees.join("、") });
    setSelectedSummary(`${item.title}（${item.time}）`);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `基于当前日程“${item.title}”生成通知草稿。`);
    addToolLog("生成通知草稿", `${item.title} · ${scheduleCommands.notify}`);
    patchContext({
      parsedIntent: "通知日程参与人",
      resolvedObject: `${item.title}（${item.time}）`,
      fetchedFacts: [`通知对象：${item.attendees.join("、")}`, `通知文本已生成`],
      missingInfo: ["等待用户确认发送或编辑文案"],
      executionPlan: `消息 Shortcut → ${scheduleCommands.notify}`,
      renderPlan: "通知草稿卡片",
      nextAction: "确认发送 / 编辑文案 / 暂不发送",
      systemResult: "AI 已生成可发送的消息草稿",
    });
    setReplayDecision("通知草稿卡片", "当前最合适的是先让用户检查沟通内容。", "刚完成的操作结果、参与人列表、日程最新状态。", "用户可一键发送，也可继续修改消息。");
    pushAssistant({ type: "notify-draft", text, targetText: item.attendees.join("、") });
  };

  const startScheduleCancel = (item) => {
    setCurrentTask(`取消日程 · ${item.title}`);
    setLastCommand(scheduleCommands.cancel);
    setActiveFlow({ type: "schedule-cancel", id: item.id, reason: "需求变更" });
    setSelectedSummary(`${item.title}（${item.time}）`);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `进入取消流程，当前对象为“${item.title}”。`);
    addToolLog("进入取消确认", `${item.title} · 等待原因与通知策略`);
    patchContext({
      parsedIntent: "取消日程",
      resolvedObject: `${item.title}（${item.time}）`,
      fetchedFacts: [`参与人：${item.attendees.join("、")}`, "默认取消原因：需求变更", "系统会自动通知相关参与人"],
      missingInfo: ["等待确认取消原因"],
      executionPlan: `确认后执行 → ${scheduleCommands.cancel}`,
      renderPlan: "取消确认卡片",
      nextAction: "确认取消或返回",
      systemResult: "尚未执行删除写操作",
    });
    setReplayDecision("取消确认卡片", "取消日程属于高风险写操作。", "当前对象、风险等级、参与人列表。", "用户确认后才会真正执行取消。");
    pushAssistant({ type: "cancel-confirm", title: item.title, meta: `${item.time} · ${item.location}`, noun: "日程", reason: "需求变更" });
  };

  const updateCancelReason = (reason) => {
    setActiveStage("intent");
    setActiveFlow((prev) => {
      if (prev.type !== "schedule-cancel") return prev;
      updateLastAssistantMessage((message) => (message.type === "cancel-confirm" ? { ...message, reason } : message));
      patchContext({
        fetchedFacts: [`取消原因：${reason}`, "系统会自动通知相关参与人"],
        systemResult: "AI 已接收最新取消参数",
      });
      return { ...prev, reason };
    });
  };

  const executeScheduleCancel = (item, reason) => {
    setScheduleItems((prev) => prev.filter((entry) => entry.id !== item.id));
    markLinkedMeetingCancelled(item);
    setCurrentTask(`取消完成 · ${item.title}`);
    setLastCommand(scheduleCommands.cancel);
    setActiveFlow({ type: "idle" });
    setActiveStage("tool");
    addTrace("AI 执行", `确认取消日程“${item.title}”。`);
    addToolLog("执行删除", `${item.title} · ${scheduleCommands.cancel}`);
    addToolLog("系统通知", `${item.title} · 已自动通知 ${item.attendees.join("、")}`);
    patchContext({
      parsedIntent: "日程已取消",
      resolvedObject: item.title,
      fetchedFacts: [`取消原因：${reason}`, `已自动通知参与人：${item.attendees.join("、")}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${scheduleCommands.cancel}`,
      renderPlan: "成功卡片",
      nextAction: "返回今日日程",
      systemResult: "系统已移除该日程对象，并自动通知相关参与人",
    });
    setToolPacket("API Command", scheduleCommands.cancel, `输入：event_id=${item.id} + reason=${reason}。`, `输出：日程 ${item.title} 已删除，并已自动通知参与人。`, "流程在成功卡片处收束。");
    setReplayDecision("成功卡片", "取消完成后，用户需要明确结果。通知由系统自动完成，不再额外确认。", "删除结果、取消原因、参与人列表。", "返回日程浏览态。");
    pushAssistant({
      type: "success",
      title: "日程已取消",
      description: "该日程已经从列表中移除，并已自动通知参与人。",
      summary: `${item.title} 已取消。原因：${reason}。系统已自动通知 ${item.attendees.join("、")}。`,
      tone: "red",
      actions: [
        { label: "返回今日日程", onClick: () => runActionWithContext("查询今日日程", "结果卡片按钮", openTodaySchedules) },
      ],
    });
  };

  const confirmCancel = () => {
    if (activeFlow.type === "schedule-cancel") {
      const item = scheduleItems.find((entry) => entry.id === activeFlow.id);
      if (!item) return;
      executeScheduleCancel(item, activeFlow.reason);
    }
  };

  const cancelBack = () => {
    setActiveFlow({ type: "idle" });
    setActiveStage("ai");
    addTrace("流程回退", "用户放弃本次取消操作。");
    addToolLog("取消流程返回", "放弃本次取消操作");
    patchContext({
      missingInfo: ["无"],
      nextAction: "继续浏览列表或发起其他任务",
      systemResult: "不会执行取消操作",
    });
    pushAssistant({ type: "assistant-text", text: "好的，这次不会执行取消操作。" });
  };

  const startFreeSlotFlow = (forType, options = {}) => {
    const slotOptions = options.slots || freeSlots;
    const users = options.users || ["李四", "王五", "商业化团队"];
    const rangeLabel = options.rangeLabel || "下周";
    const resolvedObject = users.join("、");
    const defaultMeetingDraft = options.defaultMeetingDraft || { title: "产品评审会", participants: users.join("、"), room: "飞书会议" };
    setCurrentTask(forType === "schedule" ? "查询共同空闲时间（用于新建日程）" : `查询共同空闲时间（用于预约会议） · ${rangeLabel}`);
    setLastCommand(scheduleCommands.freebusy);
    setActiveFlow({ type: forType === "schedule" ? "schedule-free-slots" : "meeting-free-slots", forType, users, rangeLabel, defaultMeetingDraft, slots: slotOptions });
    setSelectedSummary(resolvedObject);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", "识别为多人时间协调任务，先查共同空闲时间。");
    addToolLog("查询忙闲", scheduleCommands.freebusy);
    patchContext({
      parsedIntent: forType === "schedule" ? "查找共同空闲时间并新建日程" : "查找共同空闲时间并预约会议",
      resolvedObject,
      fetchedFacts: [`参与人：${resolvedObject}`, `查询范围：${rangeLabel}`],
      missingInfo: ["等待用户选择一个推荐时间段"],
      executionPlan: `Shortcut / API → ${scheduleCommands.freebusy}`,
      renderPlan: "时间候选卡片",
      nextAction: "点选一个时间段，进入后续创建流程",
      systemResult: "系统已返回多组可用时间段",
    });
    setToolPacket("Shortcut / API", scheduleCommands.freebusy, `输入：参与人集合=${users.join("、")} + 时间范围=${rangeLabel}。`, `输出：${slotOptions.length} 组可行时间段候选。`, "选择最适合让用户做决策的展示方式。");
    setReplayDecision("时间候选卡片", "当前缺失的不是字段，而是“选哪个时段”这个关键决策。", "共同忙闲结果、冲突程度、推荐等级。", "点选后进入创建表单。");
    pushAssistant({
      type: "free-slots",
      title: forType === "schedule" ? "共同空闲时间（用于新建日程）" : "共同空闲时间（用于预约会议）",
      description: "我找到几个适合的时间段，你可以直接选一个。",
      slots: slotOptions,
    });
  };

  const chooseSlot = (slot) => {
    if (activeFlow.type === "schedule-free-slots") {
      const draft = { title: "产品评审日程", slotLabel: slot.label, location: "线上协作", attendees: "李四、王五、商业化团队" };
      setCurrentTask(`新建日程 · ${slot.label}`);
      setLastCommand(scheduleCommands.create);
      setActiveFlow({ type: "schedule-create", slot, draft, viaFreeSlots: true });
      setSelectedSummary(slot.label);
      setDraftSummary(`${draft.title} · ${draft.slotLabel}`);
      setActiveStage("intent");
      addTrace("用户决策", `用户选中了时间段：${slot.label}`);
      addToolLog("进入新建日程表单", `${slot.label} · 待确认标题和参与人`);
      patchContext({
        parsedIntent: "基于已选时间段新建日程",
        resolvedObject: slot.label,
        fetchedFacts: [`已选时段：${slot.label}`, `推荐说明：${slot.detail}`],
        missingInfo: ["等待确认标题 / 地点 / 参与人"],
        executionPlan: `补齐表单后执行 → ${scheduleCommands.create}`,
        renderPlan: "新建日程表单",
        nextAction: "确认创建日程",
        systemResult: "AI 已进入新建日程阶段",
      });
      setReplayDecision("新建日程表单", "已经知道什么时候安排，但还需要确认标题、地点和参与人。", "选中的时间段、参与人集合、当前意图。", "表单补齐后进入真实创建命令。");
      pushAssistant({ type: "schedule-create", draft });
      return;
    }

    if (activeFlow.type === "meeting-free-slots") {
      const draft = {
        title: activeFlow.defaultMeetingDraft?.title || "产品评审会",
        participants: activeFlow.defaultMeetingDraft?.participants || "李四、王五、商业化团队",
        room: activeFlow.defaultMeetingDraft?.room || "飞书会议",
        slotLabel: slot.label,
      };
      setCurrentTask(`预约会议 · ${slot.label}`);
      setLastCommand(meetingCommands.book);
      setActiveFlow({ type: "meeting-book", slot, draft });
      setSelectedSummary(slot.label);
      setDraftSummary(`${draft.title} · ${draft.slotLabel}`);
      setActiveStage("intent");
      addTrace("用户决策", `用户选中了会议时间段：${slot.label}`);
      addToolLog("进入预约会议表单", `${slot.label} · 待确认标题和参会人`);
      patchContext({
        parsedIntent: "基于已选时间段预约会议",
        resolvedObject: slot.label,
        fetchedFacts: [`已选时段：${slot.label}`, `推荐说明：${slot.detail}`],
        missingInfo: ["等待确认会议标题 / 会议方式 / 参会人"],
        executionPlan: `补齐表单后执行 → ${meetingCommands.book}`,
        renderPlan: "预约会议表单",
        nextAction: "确认预约会议",
        systemResult: "AI 已进入预约会议阶段",
      });
      setReplayDecision("预约会议表单", "已经知道什么时候开，但还需要确认会议标题、方式和参会人。", "选中的时间段、参会人集合、当前意图。", "表单补齐后进入真实预约命令。");
      pushAssistant({
        type: "meeting-form",
        title: "预约会议",
        description: "确认会议标题、方式和参会人后即可预约。",
        draft,
        confirmLabel: "预约会议",
      });
    }
  };

  const startScheduleCreate = () => {
    const draft = { title: "产品评审日程", slotLabel: "下周二 10:00 - 11:00", location: "线上协作", attendees: "李四、王五、商业化团队" };
    setCurrentTask("新建日程");
    setLastCommand(scheduleCommands.create);
    setActiveFlow({ type: "schedule-create", draft, viaFreeSlots: false });
    setSelectedSummary("待创建日程");
    setDraftSummary(`${draft.title} · ${draft.slotLabel}`);
    setActiveStage("ai");
    addTrace("AI 编排", "直接进入新建日程表单，等待补齐时间、地点和参与人。");
    addToolLog("进入新建日程表单", "无需先查共同空闲时间");
    patchContext({
      parsedIntent: "新建日程",
      resolvedObject: "待创建日程",
      fetchedFacts: [`默认时间：${draft.slotLabel}`, `默认地点：${draft.location}`, `默认参与人：${draft.attendees}`],
      missingInfo: ["等待确认标题 / 时间 / 地点 / 参与人"],
      executionPlan: `补齐表单后执行 → ${scheduleCommands.create}`,
      renderPlan: "新建日程表单",
      nextAction: "确认创建日程",
      systemResult: "AI 已进入新建日程阶段",
    });
    setReplayDecision("新建日程表单", "当前不需要先查共同空闲，直接补齐创建参数更高效。", "用户原始意图、默认时间、默认地点、参与人集合。", "表单补齐后进入真实创建命令。");
    pushAssistant({ type: "schedule-create", draft });
  };

  const updateScheduleCreateDraft = (field, value) => {
    setActiveStage("intent");
    setActiveFlow((prev) => {
      if (prev.type !== "schedule-create") return prev;
      const draft = { ...prev.draft, [field]: value };
      setDraftSummary(`${draft.title} · ${draft.slotLabel}`);
      updateLastAssistantMessage((message) => (message.type === "schedule-create" ? { ...message, draft } : message));
      patchContext({
        fetchedFacts: [`草稿标题：${draft.title}`, `草稿时间：${draft.slotLabel}`, `草稿地点：${draft.location}`],
        missingInfo: ["确认后即可创建日程"],
        nextAction: "点击“创建日程”",
        systemResult: "AI 已接收新建日程表单更新",
      });
      return { ...prev, draft };
    });
  };

  const executeScheduleCreate = (draft) => {
    const base = resolveSlotBase(draft.slotLabel);
    if (!base) return null;
    const newItem = {
      id: `s${Date.now()}`,
      title: draft.title,
      start: base.start,
      end: base.end,
      time: createRange(base.start, base.end),
      location: draft.location,
      attendees: draft.attendees.split(/[、,，]/).map((item) => item.trim()).filter(Boolean),
      reminder: "开始前 10 分钟",
      notes: "由统一飞书助手创建。",
      status: "draft",
      dateLabel: base.dateLabel,
      linkedMeetingId: null,
    };
    setScheduleItems((prev) => sortByStart([...prev, newItem]));
    setCurrentTask(`创建完成 · ${newItem.title}`);
    setLastCommand(scheduleCommands.create);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(`${newItem.title}（${newItem.dateLabel} ${newItem.time}）`);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `创建新的日程对象“${newItem.title}”。`);
    addToolLog("创建日程", `${newItem.title} · ${scheduleCommands.create}`);
    addToolLog("系统通知", `${newItem.title} · 已自动通知 ${newItem.attendees.join("、")}`);
    patchContext({
      parsedIntent: "日程创建已完成",
      resolvedObject: `${newItem.title}（${newItem.dateLabel} ${newItem.time}）`,
      fetchedFacts: [`时间：${newItem.dateLabel} ${newItem.time}`, `参与人：${newItem.attendees.join("、")}`, `已自动通知参与人：${newItem.attendees.join("、")}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${scheduleCommands.create}`,
      renderPlan: "创建成功卡片",
      nextAction: "查看详情或去预约关联会议",
      systemResult: "系统已创建新建日程对象，并自动通知相关参与人",
    });
    setToolPacket("API Command", scheduleCommands.create, `输入：标题=${newItem.title} + 时间=${newItem.dateLabel} ${newItem.time} + 参与人。`, `输出：系统创建了新的日程对象 ${newItem.title}，并已自动通知参与人。`, "接下来根据新对象决定如何收束任务。");
    setReplayDecision("创建成功卡片", "创建动作已完成，用户首先需要一个确定性结果。通知已由系统自动完成。", "新对象 ID、时间、参与人、创建上下文。", "从成功卡片继续查看详情或去会议域预约会议。");
    pushAssistant({
      type: "success",
      title: "日程已创建",
      description: "新的日程对象已创建，并已自动通知参与人。",
      summary: `${newItem.title} 已创建在 ${newItem.dateLabel} ${newItem.time}，参与人 ${newItem.attendees.join("、")}。系统已自动通知相关参与人。`,
      actions: [
        { label: "查看详情", onClick: () => runActionWithContext(`查看“${newItem.title}”详情`, "结果卡片按钮", () => openScheduleDetail(newItem)) },
        { label: "去预约会议", onClick: () => { switchDomain("general"); runActionWithContext("预约会议", "结果卡片按钮", () => startFreeSlotFlow("meeting")); } },
      ],
    });
    return newItem;
  };

  const confirmScheduleCreate = () => {
    if (activeFlow.type !== "schedule-create") return;
    executeScheduleCreate(activeFlow.draft);
  };

  const backFromScheduleCreate = () => {
    if (activeFlow.type === "schedule-create" && activeFlow.viaFreeSlots) {
      startFreeSlotFlow("schedule");
      return;
    }
    setActiveFlow({ type: "idle" });
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("流程回退", "用户退出新建日程流程。");
    addToolLog("退出新建日程", "放弃本次日程创建");
    patchContext({
      missingInfo: ["无"],
      nextAction: "继续浏览日程或发起其他任务",
      systemResult: "不会执行本次日程创建",
    });
    pushAssistant({ type: "assistant-text", text: "好的，这次先不创建日程。" });
  };

  const startMeetingNow = () => {
    const draft = { title: "临时讨论会", participants: "李四、王五", room: "飞书会议" };
    setCurrentTask("发起会议");
    setLastCommand(meetingCommands.start);
    setActiveFlow({ type: "meeting-start", draft });
    setSelectedSummary("即时会议");
    setDraftSummary(`${draft.title} · ${draft.participants}`);
    setActiveStage("ai");
    addTrace("AI 编排", "进入发起会议流程。");
    addToolLog("进入发起会议表单", `${draft.title} · 待确认参会人和会议方式`);
    patchContext({
      parsedIntent: "立即发起会议",
      resolvedObject: "即时会议",
      fetchedFacts: [`默认标题：${draft.title}`, `默认参会人：${draft.participants}`],
      missingInfo: ["等待确认会议标题 / 参会人 / 会议方式"],
      executionPlan: `补齐表单后执行 → ${meetingCommands.start}`,
      renderPlan: "发起会议表单",
      nextAction: "确认发起会议",
      systemResult: "尚未执行发起会议命令",
    });
    setReplayDecision("发起会议表单", "立即会议需要先明确标题、参会人和会议方式。", "会议域、当前任务、默认表单值。", "表单补齐后进入真实发起命令。");
    pushAssistant({
      type: "meeting-form",
      title: "发起会议",
      description: "确认会议标题、参会人和会议方式后即可发起。",
      draft,
      confirmLabel: "发起会议",
    });
  };

  const updateMeetingFormDraft = (field, value) => {
    setActiveStage("intent");
    setActiveFlow((prev) => {
      if (!["meeting-start", "meeting-book"].includes(prev.type)) return prev;
      const draft = { ...prev.draft, [field]: value };
      setDraftSummary(draft.slotLabel ? `${draft.title} · ${draft.slotLabel}` : `${draft.title} · ${draft.participants}`);
      updateLastAssistantMessage((message) => (message.type === "meeting-form" ? { ...message, draft } : message));
      patchContext({
        fetchedFacts: [`会议标题：${draft.title}`, `参会人：${draft.participants}`, `会议方式：${draft.room}`],
        missingInfo: ["确认后即可执行"],
        nextAction: prev.type === "meeting-start" ? "点击“发起会议”" : "点击“预约会议”",
        systemResult: "AI 已接收会议表单更新",
      });
      return { ...prev, draft };
    });
  };

  const executeMeetingStart = (draft) => {
    const newMeeting = {
      id: `m${Date.now()}`,
      title: draft.title,
      start: "现在",
      end: "进行中",
      time: "现在起立即开始",
      room: draft.room,
      participants: draft.participants.split(/[、,，]/).map((item) => item.trim()).filter(Boolean),
      status: "live",
      agenda: "由统一飞书助手发起的即时会议。",
      linkedScheduleId: null,
      recordId: null,
    };
    setMeetingItems((prev) => [newMeeting, ...prev]);
    setCurrentTask(`发起完成 · ${newMeeting.title}`);
    setLastCommand(meetingCommands.start);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(`${newMeeting.title}（${newMeeting.time}）`);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `发起即时会议“${newMeeting.title}”。`);
    addToolLog("发起会议", `${newMeeting.title} · ${meetingCommands.start}`);
    patchContext({
      parsedIntent: "会议发起已完成",
      resolvedObject: `${newMeeting.title}（${newMeeting.time}）`,
      fetchedFacts: [`参会人：${newMeeting.participants.join("、")}`, `会议方式：${newMeeting.room}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${meetingCommands.start}`,
      renderPlan: "发起成功卡片",
      nextAction: "加入会议或查看会议详情",
      systemResult: "系统已创建并启动即时会议",
    });
    setToolPacket("API Command", meetingCommands.start, `输入：标题=${newMeeting.title} + 参会人 + 会议方式。`, `输出：即时会议 ${newMeeting.title} 已启动。`, "下一步通常是直接加入会议。");
    setReplayDecision("发起成功卡片", "发起动作已完成，用户最需要的是确认结果并继续加入。", "会议对象、参会人、即时会议状态。", "从成功卡片继续加入会议或查看详情。");
    pushAssistant({
      type: "success",
      title: "会议已发起",
      description: "即时会议已经启动。",
      summary: `${newMeeting.title} 已发起，参会人 ${newMeeting.participants.join("、")}。`,
      actions: [
        { label: "加入会议", onClick: () => runActionWithContext(`加入“${newMeeting.title}”`, "结果卡片按钮", () => joinMeeting(newMeeting)) },
        { label: "查看详情", onClick: () => runActionWithContext(`查看“${newMeeting.title}”详情`, "结果卡片按钮", () => openMeetingDetail(newMeeting)) },
      ],
    });
    return newMeeting;
  };

  const executeMeetingBook = (draft) => {
    const base = resolveSlotBase(draft.slotLabel);
    if (!base) return null;
    const scheduleId = `s${Date.now()}`;
    const meetingId = `m${Date.now()}1`;
    const newSchedule = {
      id: scheduleId,
      title: draft.title.replace("会", "日程"),
      start: base.start,
      end: base.end,
      time: createRange(base.start, base.end),
      location: draft.room,
      attendees: draft.participants.split(/[、,，]/).map((item) => item.trim()).filter(Boolean),
      reminder: "开始前 10 分钟",
      notes: "由会议预约流程同步生成的关联日程。",
      status: "draft",
      dateLabel: base.dateLabel,
      linkedMeetingId: meetingId,
    };
    const newMeeting = {
      id: meetingId,
      title: draft.title,
      start: base.start,
      end: base.end,
      time: `${base.dateLabel} ${base.start} - ${base.end}`,
      room: draft.room,
      participants: draft.participants.split(/[、,，]/).map((item) => item.trim()).filter(Boolean),
      status: "scheduled",
      agenda: "由统一飞书助手预约生成的会议。",
      linkedScheduleId: scheduleId,
      recordId: null,
    };
    setScheduleItems((prev) => sortByStart([...prev, newSchedule]));
    setMeetingItems((prev) => [newMeeting, ...prev]);
    setCurrentTask(`预约完成 · ${newMeeting.title}`);
    setLastCommand(meetingCommands.book);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(`${newMeeting.title}（${newMeeting.time}）`);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `预约会议“${newMeeting.title}”，并同步生成关联日程。`);
    addToolLog("预约会议", `${newMeeting.title} · ${meetingCommands.book}`);
    patchContext({
      parsedIntent: "会议预约已完成",
      resolvedObject: `${newMeeting.title}（${newMeeting.time}）`,
      fetchedFacts: [`参会人：${newMeeting.participants.join("、")}`, `已同步生成关联日程：${newSchedule.title}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${meetingCommands.book}`,
      renderPlan: "预约成功卡片",
      nextAction: "查看会议详情或查看关联日程",
      systemResult: "系统已创建会议对象，并联动创建一条日程",
    });
    setToolPacket("API Command", meetingCommands.book, `输入：标题=${newMeeting.title} + 时间=${newMeeting.time} + 参会人。`, `输出：系统创建了会议 ${newMeeting.title} 和关联日程。`, "结果会突出显示会议与日程的联动关系。");
    setReplayDecision("预约成功卡片", "预约动作已完成，用户需要明确结果，并看到与日程的联动关系。", "会议对象、关联日程对象、参会人。", "从成功卡片继续查看会议详情或打开关联日程。");
    pushAssistant({
      type: "success",
      title: "会议已预约",
      description: "会议已创建，并同步生成关联日程。",
      summary: `${newMeeting.title} 已预约在 ${newMeeting.time}，并同步创建了“${newSchedule.title}”。`,
      actions: [
        { label: "查看会议详情", onClick: () => runActionWithContext(`查看“${newMeeting.title}”详情`, "结果卡片按钮", () => openMeetingDetail(newMeeting)) },
        { label: "查看关联日程", onClick: () => runActionWithContext(`查看“${newSchedule.title}”详情`, "结果卡片按钮", () => openScheduleDetail(newSchedule)) },
      ],
    });
    return { newMeeting, newSchedule };
  };

  const confirmMeetingForm = () => {
    if (activeFlow.type === "meeting-start") {
      executeMeetingStart(activeFlow.draft);
      return;
    }

    if (activeFlow.type === "meeting-book") {
      executeMeetingBook(activeFlow.draft);
    }
  };

  const backFromMeetingForm = () => {
    if (activeFlow.type === "meeting-start") {
      setActiveFlow({ type: "idle" });
      pushAssistant({ type: "assistant-text", text: "好的，已退出发起会议流程。" });
      return;
    }
    if (activeFlow.type === "meeting-book") {
      startFreeSlotFlow("meeting");
    }
  };

  const openMeetingDetail = (item) => {
    setCurrentTask(`查看会议详情 · ${item.title}`);
    setLastCommand(meetingCommands.join);
    setActiveFlow({ type: "meeting-detail", id: item.id });
    setSelectedSummary(`${item.title}（${item.time}）`);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `锁定对象“${item.title}”，准备读取会议详情。`);
    addToolLog("读取会议详情", `${item.title} · ${meetingCommands.join}`);
    patchContext({
      parsedIntent: "查询会议详情",
      resolvedObject: `${item.title}（${item.time}）`,
      fetchedFacts: [`方式：${item.room}`, `参会人：${item.participants.join("、")}`, `状态：${meetingStatusText(item.status)}`],
      missingInfo: ["无"],
      executionPlan: "读取会议对象详情",
      renderPlan: "会议详情卡片",
      nextAction: "加入会议 / 会议记录 / 查看关联日程",
      systemResult: "系统已返回该会议的完整详情",
    });
    setReplayDecision("会议详情卡片", "当前最关心的是单个会议对象的完整状态。", "当前对象、会议字段、触发动作=查看详情。", "从详情卡片继续加入会议、查看记录或查看关联日程。");
    pushAssistant({ type: "meeting-detail", item });
  };

  const startJoinMeetingSelection = () => {
    const candidates = meetingItems.filter((item) => item.status === "live" || item.status === "scheduled");
    setCurrentTask("选择要加入的会议");
    setLastCommand(meetingCommands.join);
    setActiveFlow({ type: "select-join-meeting", candidateIds: candidates.map((item) => item.id) });
    setSelectedSummary(candidates.length ? `${candidates.length} 个候选会议` : "未找到候选会议");
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", "准备加入会议，先给出候选会议列表。");
    addToolLog("查找可加入会议", `${candidates.length} 个候选会议`);
    patchContext({
      parsedIntent: "加入会议",
      resolvedObject: candidates.length ? `匹配到 ${candidates.length} 个候选会议` : "未命中对象",
      fetchedFacts: candidates.map((item) => `${item.title} · ${item.time} · ${meetingStatusText(item.status)}`),
      missingInfo: ["等待用户点选一个会议，或直接回复会议名称"],
      executionPlan: `先选会议 → 再执行 ${meetingCommands.join}`,
      renderPlan: "候选会议卡片",
      nextAction: "点击候选会议，或直接回复会议名称",
      systemResult: candidates.length ? "系统已返回可加入的会议列表" : "未找到可加入会议",
    });
    setReplayDecision("候选会议卡片", "加入会议前需要先明确对象。", "进行中 / 已预约会议集合。", "选定对象后执行加入动作。");
    pushAssistant({ type: "assistant-text", text: candidates.length ? "我找到几个可加入的会议，请先选一个。你也可以直接回复会议名称。" : "当前没有可加入的会议。" });
    if (candidates.length) {
      pushAssistant({
        type: "choice",
        title: "候选会议",
        description: "请选择你要加入的会议。",
        items: buildChoiceItems(candidates, (item) => `${item.time} · ${meetingStatusText(item.status)}`),
        onPick: (choice) => {
          const selected = choice.raw || candidates.find((item) => item.id === choice.id);
          if (!selected) return;
          joinMeeting(selected);
        },
      });
    }
  };

  const joinMeeting = (item) => {
    if (!item) return;
    setCurrentTask(`加入会议 · ${item.title}`);
    setLastCommand(meetingCommands.join);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(`${item.title}（${item.time}）`);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `执行加入会议“${item.title}”。`);
    addToolLog("加入会议", `${item.title} · ${meetingCommands.join}`);
    patchContext({
      parsedIntent: "加入会议已完成",
      resolvedObject: `${item.title}（${item.time}）`,
      fetchedFacts: [`会议方式：${item.room}`, `参会人：${item.participants.join("、")}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${meetingCommands.join}`,
      renderPlan: "加入成功卡片",
      nextAction: item.recordId ? "查看会议记录或返回会议详情" : "查看会议详情",
      systemResult: item.status === "scheduled" ? "已进入候会状态" : "已加入会议",
    });
    setToolPacket("API Command", meetingCommands.join, `输入：meeting_id=${item.id}`, `输出：已加入 ${item.title}。`, item.status === "scheduled" ? "会议尚未开始，进入候会状态。" : "会议已开始，进入会议中。");
    setReplayDecision("加入成功卡片", "加入动作完成后，需要给用户一个明确结果。", "会议状态、会议方式、对象详情。", item.recordId ? "可继续查看会议记录。" : "可继续查看会议详情。");
    pushAssistant({
      type: "success",
      title: item.status === "scheduled" ? "已进入候会状态" : "已加入会议",
      description: item.status === "scheduled" ? "会议开始后会自动进入。" : "你已经进入会议。",
      summary: `${item.title} · ${item.time} · ${item.room}`,
      actions: [
        { label: "查看会议详情", onClick: () => runActionWithContext(`查看“${item.title}”详情`, "结果卡片按钮", () => openMeetingDetail(item)) },
        ...(item.recordId ? [{ label: "会议记录", onClick: () => runActionWithContext(`查看“${item.title}”会议记录`, "结果卡片按钮", () => openRecordByMeeting(item)) }] : []),
      ],
    });
  };

  const openRecordList = () => {
    setCurrentTask("查看会议记录");
    setLastCommand(meetingCommands.record);
    setActiveFlow({ type: "select-record", candidateIds: recordItems.map((item) => item.id) });
    setSelectedSummary(recordItems.length ? `${recordItems.length} 条会议记录` : "暂无会议记录");
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", "准备查看会议记录，先给出候选记录列表。");
    addToolLog("查找会议记录", `${recordItems.length} 条候选记录`);
    patchContext({
      parsedIntent: "查看会议记录",
      resolvedObject: recordItems.length ? `匹配到 ${recordItems.length} 条记录` : "暂无记录",
      fetchedFacts: recordItems.map((item) => `${item.title} · ${item.time}`),
      missingInfo: ["等待用户点选一条记录，或直接回复记录名称"],
      executionPlan: `先选记录 → 再执行 ${meetingCommands.record}`,
      renderPlan: "会议记录候选卡片",
      nextAction: "点击候选记录，或直接回复记录名称",
      systemResult: recordItems.length ? "系统已返回会议记录列表" : "暂无会议记录",
    });
    setReplayDecision("会议记录候选卡片", "查看会议记录前需要先明确对象。", "会议记录集合、时间信息。", "选定对象后进入记录详情。");
    pushAssistant({ type: "assistant-text", text: recordItems.length ? "我找到最近的会议记录，请先选一条。你也可以直接回复记录名称。" : "当前还没有可用的会议记录。" });
    if (recordItems.length) {
      pushAssistant({
        type: "choice",
        title: "候选会议记录",
        description: "请选择你要查看的会议记录。",
        items: buildChoiceItems(recordItems, (item) => item.time),
        onPick: (choice) => {
          const selected = choice.raw || recordItems.find((item) => item.id === choice.id);
          if (!selected) return;
          openRecordDetail(selected);
        },
      });
    }
  };

  const openRecordByMeeting = (meeting) => {
    const record = recordItems.find((item) => item.id === meeting.recordId);
    if (record) openRecordDetail(record);
  };

  const openRecordDetail = (record) => {
    if (!record) return;
    setCurrentTask(`查看会议记录 · ${record.title}`);
    setLastCommand(meetingCommands.record);
    setActiveFlow({ type: "record-detail", id: record.id });
    setSelectedSummary(`${record.title}（${record.time}）`);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `锁定对象“${record.title}”，准备读取会议记录。`);
    addToolLog("读取会议记录", `${record.title} · ${meetingCommands.record}`);
    patchContext({
      parsedIntent: "查询会议记录详情",
      resolvedObject: `${record.title}（${record.time}）`,
      fetchedFacts: [`发言人：${record.speakers.join("、")}`, `概述：${record.summary}`],
      missingInfo: ["无"],
      executionPlan: `API Command → ${meetingCommands.record}`,
      renderPlan: "会议记录详情卡片",
      nextAction: "生成摘要或发送记录",
      systemResult: "系统已返回该会议记录的完整内容",
    });
    setToolPacket("API Command", meetingCommands.record, `输入：record_id=${record.id}`, `输出：会议记录 ${record.title} 的完整内容。`, "组织成适合继续处理的记录详情卡片。");
    setReplayDecision("会议记录详情卡片", "用户当前最关心的是单条会议记录的完整内容。", "记录对象、摘要、行动项。", "从记录详情继续生成摘要或发送记录。");
    pushAssistant({ type: "record-detail", record });
  };

  const openNotifyDraftForMeeting = (item, text) => {
    setCurrentTask(`通知参会人 · ${item.title}`);
    setLastCommand(meetingCommands.send);
    setActiveFlow({ type: "notify", targetType: "meeting", itemId: item.id, text, targetText: item.participants.join("、") });
    setSelectedSummary(`${item.title}（${item.time}）`);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `基于当前会议“${item.title}”生成通知草稿。`);
    addToolLog("生成通知草稿", `${item.title} · ${meetingCommands.send}`);
    patchContext({
      parsedIntent: "通知会议参会人",
      resolvedObject: `${item.title}（${item.time}）`,
      fetchedFacts: [`通知对象：${item.participants.join("、")}`, `通知文本已生成`],
      missingInfo: ["等待用户确认发送或编辑文案"],
      executionPlan: `消息 Shortcut → ${meetingCommands.send}`,
      renderPlan: "通知草稿卡片",
      nextAction: "确认发送 / 编辑文案 / 暂不发送",
      systemResult: "AI 已生成可发送的消息草稿",
    });
    setReplayDecision("通知草稿卡片", "当前最合适的是先让用户检查沟通内容。", "会议结果、参会人列表、会议状态。", "用户可一键发送，也可继续修改消息。");
    pushAssistant({ type: "notify-draft", text, targetText: item.participants.join("、") });
  };

  const sendNotify = () => {
    if (activeFlow.type !== "notify") return;
    const isSchedule = activeFlow.targetType === "schedule";
    const item = isSchedule
      ? scheduleItems.find((entry) => entry.id === activeFlow.itemId)
      : meetingItems.find((entry) => entry.id === activeFlow.itemId);
    const targetText = activeFlow.targetText;
    const title = item ? item.title : "当前对象";
    const command = isSchedule ? scheduleCommands.notify : meetingCommands.send;
    setCurrentTask(`通知发送完成 · ${title}`);
    setLastCommand(command);
    setActiveFlow({ type: "idle" });
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `发送关于“${title}”的通知消息。`);
    addToolLog("发送通知", `${title} · ${command}`);
    patchContext({
      parsedIntent: "通知已发送",
      missingInfo: ["无"],
      executionPlan: `已执行 → ${command}`,
      renderPlan: "发送成功卡片",
      nextAction: isSchedule ? "返回今日日程或查看日程详情" : "查看会议详情或返回通用域",
      systemResult: "系统已发送通知消息",
    });
    setToolPacket("Shortcut", command, `输入：目标对象 + 草稿消息。`, `输出：消息已发送给 ${targetText}。`, "流程会收束成一次成功反馈。");
    setReplayDecision("发送成功卡片", "通知已完成，需要明确收束当前流程。", "消息发送结果、当前对象、上一任务上下文。", isSchedule ? "返回日程，或继续查看该日程。" : "返回通用域，或继续查看该会议。");
    pushAssistant({
      type: "success",
      title: "通知已发送",
      description: "消息已经送达。",
      summary: `已向 ${targetText} 发送相关通知。`,
      actions: isSchedule
        ? [
            { label: "返回今日日程", onClick: () => runActionWithContext("查询今日日程", "结果卡片按钮", openTodaySchedules) },
            ...(item ? [{ label: "查看日程详情", onClick: () => runActionWithContext(`查看“${title}”详情`, "结果卡片按钮", () => openScheduleDetail(item)) }] : []),
          ]
        : [
            ...(item ? [{ label: "查看会议详情", onClick: () => runActionWithContext(`查看“${title}”详情`, "结果卡片按钮", () => openMeetingDetail(item)) }] : []),
            { label: "返回通用域", onClick: () => setActiveDomain("general") },
          ],
    });
  };

  const skipNotify = () => {
    setActiveFlow({ type: "idle" });
    setActiveStage("ai");
    addTrace("用户决策", "用户选择暂不发送通知。");
    addToolLog("跳过通知", "用户选择暂不发送通知");
    patchContext({
      missingInfo: ["无"],
      nextAction: "之后仍然可以再次发起通知",
      systemResult: "本次不会发送通知消息",
    });
    pushAssistant({ type: "assistant-text", text: "好的，这次先不发送通知。之后仍然可以继续发送。" });
  };

  const editNotifyText = () => {
    setActiveStage("ai");
    addTrace("用户决策", "用户希望继续编辑通知文案。");
    addToolLog("草稿可编辑", "这里保留为演示态，真实产品可继续进入消息编辑器");
    patchContext({
      nextAction: "打开消息编辑器并继续保留当前上下文",
      systemResult: "这里先保留为演示态",
    });
    pushAssistant({ type: "assistant-text", text: "这里先保留为演示态：真实产品里会继续打开消息编辑器，让你修改文案后再发送。" });
  };

  const handleRecordAction = (action, record) => {
    if (action === "record-summary") {
      setCurrentTask(`生成摘要 · ${record.title}`);
      setActiveStage("ai");
      addTrace("AI 生成", `基于“${record.title}”整理摘要。`);
      patchContext({
        parsedIntent: "生成会议记录摘要",
        resolvedObject: `${record.title}（${record.time}）`,
        fetchedFacts: [`概述：${record.summary}`, `行动项：${record.actions.length} 条`],
        missingInfo: ["无"],
        executionPlan: "基于记录内容生成摘要",
        renderPlan: "摘要成功卡片",
        nextAction: "发送记录或继续查看记录详情",
        systemResult: "AI 已根据记录内容生成摘要",
      });
      pushAssistant({
        type: "success",
        title: "摘要已生成",
        description: "我已经整理出一版简明摘要。",
        summary: `${record.summary}；行动项包括：${record.actions.join("、")}。`,
        actions: [
          { label: "发送会议记录", onClick: () => runActionWithContext(`发送“${record.title}”会议记录`, "结果卡片按钮", () => handleRecordAction("record-send", record)) },
          { label: "返回记录详情", onClick: () => runActionWithContext(`查看“${record.title}”详情`, "结果卡片按钮", () => openRecordDetail(record)) },
        ],
      });
      return;
    }

    if (action === "record-send") {
      const text = `各位好，${record.title} 已整理完成。摘要：${record.summary}`;
      setCurrentTask(`发送会议记录 · ${record.title}`);
      setLastCommand(meetingCommands.send);
      setActiveFlow({ type: "notify", targetType: "meeting-record", itemId: record.id, text, targetText: record.speakers.join("、") });
      setSelectedSummary(`${record.title}（${record.time}）`);
      setDraftSummary("无");
      setActiveStage("ai");
      addTrace("AI 编排", `基于会议记录“${record.title}”生成发送草稿。`);
      addToolLog("生成发送草稿", `${record.title} · ${meetingCommands.send}`);
      patchContext({
        parsedIntent: "发送会议记录",
        resolvedObject: `${record.title}（${record.time}）`,
        fetchedFacts: [`发送对象：${record.speakers.join("、")}`, `记录摘要：${record.summary}`],
        missingInfo: ["等待用户确认发送或编辑文案"],
        executionPlan: `消息 Shortcut → ${meetingCommands.send}`,
        renderPlan: "通知草稿卡片",
        nextAction: "确认发送 / 编辑文案 / 暂不发送",
        systemResult: "AI 已生成会议记录发送草稿",
      });
      setReplayDecision("通知草稿卡片", "发送会议记录前需要让用户确认文案。", "记录对象、摘要、发送对象。", "用户可一键发送，也可继续修改消息。");
      pushAssistant({ type: "notify-draft", text, targetText: record.speakers.join("、") });
    }
  };

  const getTodoFilterMeta = (filter) => {
    if (filter === "pending") return { title: "待处理", description: "这里只保留当前确实需要你处理的事项和审批。", command: todoCommands.pending };
    if (filter === "initiated") return { title: "我发起的", description: "这里聚合你发起的审批。默认等待别人审核，不会进入待处理。", command: todoCommands.initiated };
    if (filter === "done") return { title: "已处理", description: "这里展示你已经处理完成的系统级待办。", command: todoCommands.done };
    if (filter === "cc") return { title: "抄送我", description: "这里展示只需要知会、不需要你执行动作的待办。", command: todoCommands.cc };
    return { title: "全部待办", description: "待办是系统级应用，会统一承接事项、审批和抄送。", command: todoCommands.all };
  };

  const listTodoItems = (filter) => {
    if (filter === "pending") return todoItems.filter((item) => canCurrentUserProcessTodo(item));
    if (filter === "initiated") return todoItems.filter((item) => isTodoInitiatedByCurrentUser(item));
    if (filter === "done") return todoItems.filter((item) => item.status === "done");
    if (filter === "cc") return todoItems.filter((item) => item.status === "cc");
    return todoItems;
  };

  const openTodoList = (filter = "all") => {
    const meta = getTodoFilterMeta(filter);
    const items = listTodoItems(filter);
    setCurrentTask(`查看待办 · ${meta.title}`);
    setLastCommand(meta.command);
    setActiveFlow({ type: "todo-list", filter });
    setSelectedSummary(meta.title);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `进入待办域，读取“${meta.title}”列表。`);
    addToolLog("读取待办列表", `${meta.title} · ${meta.command}`);
    patchContext({
      parsedIntent: `查看${meta.title}`,
      resolvedObject: meta.title,
      fetchedFacts: [`列表共 ${items.length} 条`, `待办是系统级入口，汇总事项/审批/抄送`],
      missingInfo: ["无"],
      executionPlan: `Shortcut → ${meta.command}`,
      renderPlan: "待办列表卡片",
      nextAction: "查看详情 / 处理待办 / 发起审批",
      systemResult: `系统已返回 ${meta.title} 列表`,
    });
    setToolPacket("Shortcut", meta.command, `输入：filter=${filter}`, `输出：${items.length} 条待办对象。`, "按待办类型和状态回显待办列表卡片。");
    setReplayDecision("待办列表卡片", "待办域以系统级列表为主，需要先让用户看见当前工作池。", "待办状态、类型、列表数量。", "继续进入详情、处理动作或发起审批。");
    pushAssistant({ type: "todo-list", title: meta.title, description: meta.description, items });
  };

  const openTodoDetail = (item) => {
    setCurrentTask(`查看待办详情 · ${item.title}`);
    setLastCommand(todoCommands.detail);
    setActiveFlow({ type: "todo-detail", id: item.id });
    setSelectedSummary(item.title);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `锁定待办对象“${item.title}”，准备读取详情。`);
    addToolLog("读取待办详情", `${item.title} · ${todoCommands.detail}`);
    patchContext({
      parsedIntent: "查询待办详情",
      resolvedObject: item.title,
      fetchedFacts: [`类型：${todoTypeText(item.type)}`, `状态：${todoStatusText(item.status)}`, `发起人：${item.sender}`],
      missingInfo: ["无"],
      executionPlan: `API Command → ${todoCommands.detail}`,
      renderPlan: "待办详情卡片",
      nextAction: item.status === "pending" ? "继续处理该待办" : "返回待办列表",
      systemResult: "系统已返回该待办的完整内容",
    });
    setToolPacket("API Command", todoCommands.detail, `输入：todo_id=${item.id}`, `输出：待办 ${item.title} 的完整详情对象。`, "根据待办类型回显详情卡片。");
    setReplayDecision("待办详情卡片", "用户当前需要看到事项或审批的完整上下文。", "待办对象、状态、类型。", "从详情卡片继续处理动作。");
    pushAssistant({ type: "todo-detail", item });
  };

  const openMailInbox = () => {
    const items = mailItems.filter((item) => item.folder === "inbox");
    setCurrentTask("查看邮箱 · 收件箱");
    setLastCommand(mailCommands.inbox);
    setActiveFlow({ type: "mail-list", filter: "inbox" });
    setSelectedSummary("收件箱");
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", "进入邮箱域，读取收件箱列表。");
    addToolLog("读取收件箱", mailCommands.inbox);
    patchContext({
      parsedIntent: "查看收件箱",
      resolvedObject: "收件箱",
      fetchedFacts: [`列表共 ${items.length} 封邮件`, `其中 ${items.filter((item) => item.status === "unread").length} 封未读`],
      missingInfo: ["无"],
      executionPlan: `Shortcut → ${mailCommands.inbox}`,
      renderPlan: "收件箱列表卡片",
      nextAction: "查看邮件详情或新建邮件",
      systemResult: "系统已返回收件箱列表",
    });
    setToolPacket("Shortcut", mailCommands.inbox, "输入：folder=inbox", `输出：${items.length} 封邮件。`, "按收件箱列表卡片回显。");
    setReplayDecision("收件箱列表卡片", "邮箱域以收件箱为主，需要先给用户当前来信列表。", "邮件列表、未读状态、时间信息。", "继续查看详情或新建邮件。");
    pushAssistant({ type: "mail-list", title: "收件箱", description: "这里展示最近进入收件箱的邮件。", items });
  };

  const openMailDetail = (item) => {
    setCurrentTask(`查看邮件详情 · ${item.subject}`);
    setLastCommand(mailCommands.detail);
    setActiveFlow({ type: "mail-detail", id: item.id });
    setSelectedSummary(item.subject);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `锁定邮件“${item.subject}”，准备读取详情。`);
    addToolLog("读取邮件详情", `${item.subject} · ${mailCommands.detail}`);
    patchContext({
      parsedIntent: "查询邮件详情",
      resolvedObject: item.subject,
      fetchedFacts: [`发件人：${item.sender}`, `时间：${item.time}`, `状态：${item.status === "unread" ? "未读" : "已读"}`],
      missingInfo: ["无"],
      executionPlan: `API Command → ${mailCommands.detail}`,
      renderPlan: "邮件详情卡片",
      nextAction: "返回收件箱或继续新建邮件",
      systemResult: "系统已返回该邮件的完整内容",
    });
    setToolPacket("API Command", mailCommands.detail, `输入：mail_id=${item.id}`, `输出：邮件 ${item.subject} 的完整内容。`, "按详情卡片回显。");
    setReplayDecision("邮件详情卡片", "用户当前最关心的是单封邮件的完整内容。", "邮件对象、收件人、正文。", "可返回收件箱继续处理。");
    if (item.status === "unread") {
      setMailItems((prev) => prev.map((entry) => (entry.id === item.id ? { ...entry, status: "read" } : entry)));
    }
    pushAssistant({ type: "mail-detail", item: item.status === "unread" ? { ...item, status: "read" } : item });
  };

  const startMailCreate = () => {
    const draft = {
      to: "设计组,研发组",
      cc: "王五",
      subject: "设计评审结论同步",
      body: "首页改版交互已确认，请今天 18:00 前完成最终走查。",
    };
    setCurrentTask("新建邮件");
    setLastCommand(mailCommands.send);
    setActiveFlow({ type: "mail-create", draft });
    setSelectedSummary("新邮件草稿");
    setDraftSummary(draft.subject);
    setActiveStage("ai");
    addTrace("AI 编排", "进入新建邮件流程。");
    addToolLog("进入邮件表单", `${draft.subject} · 待确认收件人和正文`);
    patchContext({
      parsedIntent: "新建邮件",
      resolvedObject: "新邮件草稿",
      fetchedFacts: [`默认收件人：${draft.to}`, `默认主题：${draft.subject}`],
      missingInfo: ["等待确认收件人 / 抄送 / 主题 / 正文"],
      executionPlan: `补齐表单后执行 → ${mailCommands.send}`,
      renderPlan: "新建邮件表单",
      nextAction: "确认发送邮件",
      systemResult: "尚未执行邮件发送命令",
    });
    setReplayDecision("新建邮件表单", "发送邮件前需要先确认收件人和正文。", "收件人、抄送、主题、正文。", "表单补齐后进入真实发送命令。");
    pushAssistant({ type: "mail-compose", draft });
  };

  const updateMailDraft = (field, value) => {
    setActiveStage("intent");
    setActiveFlow((prev) => {
      if (prev.type !== "mail-create") return prev;
      const draft = { ...prev.draft, [field]: value };
      setDraftSummary(draft.subject);
      updateLastAssistantMessage((message) => (message.type === "mail-compose" ? { ...message, draft } : message));
      patchContext({
        fetchedFacts: [`收件人：${draft.to}`, `抄送：${draft.cc || "无"}`, `主题：${draft.subject}`],
        missingInfo: ["确认后即可发送邮件"],
        nextAction: "点击“发送邮件”",
        systemResult: "AI 已接收邮件表单更新",
      });
      return { ...prev, draft };
    });
  };

  const executeMailCreate = (draft) => {
    const newItem = {
      id: `mail${Date.now()}`,
      subject: draft.subject,
      sender: CURRENT_USER,
      recipients: draft.to.split(/[、,，]/).map((item) => item.trim()).filter(Boolean),
      cc: draft.cc.split(/[、,，]/).map((item) => item.trim()).filter(Boolean),
      time: "刚刚",
      preview: draft.body,
      body: draft.body,
      status: "read",
      folder: "sent",
    };
    setMailItems((prev) => [newItem, ...prev]);
    setCurrentTask(`发送完成 · ${newItem.subject}`);
    setLastCommand(mailCommands.send);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(newItem.subject);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `发送邮件“${newItem.subject}”。`);
    addToolLog("发送邮件", `${newItem.subject} · ${mailCommands.send}`);
    patchContext({
      parsedIntent: "邮件发送已完成",
      resolvedObject: newItem.subject,
      fetchedFacts: [`收件人：${newItem.recipients.join("、")}`, `抄送：${newItem.cc.join("、") || "无"}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${mailCommands.send}`,
      renderPlan: "成功卡片",
      nextAction: "查看邮件详情或返回收件箱",
      systemResult: "系统已发送邮件",
    });
    setToolPacket("API Command", mailCommands.send, `输入：to=${draft.to} + subject=${draft.subject}`, `输出：邮件 ${newItem.subject} 已发送。`, "结果收束成成功卡片。");
    setReplayDecision("成功卡片", "邮件发送完成后，需要给用户一个确定结果。", "收件人、抄送、主题。", "可继续查看详情或返回收件箱。");
    pushAssistant({
      type: "success",
      title: "邮件已发送",
      description: "新邮件已经发送完成。",
      summary: `${newItem.subject} 已发送给 ${newItem.recipients.join("、")}。`,
      actions: [
        { label: "查看详情", onClick: () => runActionWithContext(`查看“${newItem.subject}”详情`, "结果卡片按钮", () => openMailDetail(newItem)) },
        { label: "返回收件箱", onClick: () => runActionWithContext("收件箱", "结果卡片按钮", openMailInbox) },
      ],
    });
    return newItem;
  };

  const confirmMailCreate = () => {
    if (activeFlow.type !== "mail-create") return;
    executeMailCreate(activeFlow.draft);
  };

  const backFromMailCreate = () => {
    setActiveFlow({ type: "idle" });
    setActiveStage("ai");
    addTrace("流程回退", "用户退出新建邮件流程。");
    addToolLog("退出邮件表单", "放弃本次邮件发送");
    patchContext({
      missingInfo: ["无"],
      nextAction: "继续查看收件箱或发起其他任务",
      systemResult: "不会执行本次邮件发送",
    });
    pushAssistant({ type: "assistant-text", text: "好的，这次先不发送邮件。" });
  };

  const openDriveMine = () => {
    setCurrentTask("查看微盘 · 我的文件");
    setLastCommand(driveCommands.mine);
    setActiveFlow({ type: "drive-list", filter: "mine" });
    setSelectedSummary("我的文件");
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", "进入微盘域，读取我的文件列表。");
    addToolLog("读取文件列表", driveCommands.mine);
    patchContext({
      parsedIntent: "查看我的文件",
      resolvedObject: "我的文件",
      fetchedFacts: [`列表共 ${driveItems.length} 个文件`, `其中 ${driveItems.filter((item) => item.sharedWith.length > 0).length} 个已共享`],
      missingInfo: ["无"],
      executionPlan: `Shortcut → ${driveCommands.mine}`,
      renderPlan: "文件列表卡片",
      nextAction: "下载文件 / 共享文件 / 上传文件",
      systemResult: "系统已返回我的文件列表",
    });
    setToolPacket("Shortcut", driveCommands.mine, "输入：scope=mine", `输出：${driveItems.length} 个文件。`, "按文件列表卡片回显。");
    setReplayDecision("文件列表卡片", "微盘域先以我的文件为主视图。", "文件集合、更新时间、共享状态。", "继续下载、共享或上传新文件。");
    pushAssistant({ type: "drive-list", title: "我的文件", description: "这里展示你在微盘中的文件。", items: driveItems });
  };

  const startDriveUpload = () => {
    const draft = {
      name: "新版本发布说明.pdf",
      directory: "/我的文件/版本发布",
      fileType: "PDF",
    };
    setCurrentTask("上传文件");
    setLastCommand(driveCommands.upload);
    setActiveFlow({ type: "drive-upload", draft });
    setSelectedSummary("新文件草稿");
    setDraftSummary(draft.name);
    setActiveStage("ai");
    addTrace("AI 编排", "进入上传文件流程。");
    addToolLog("进入上传表单", `${draft.name} · 待确认目录和类型`);
    patchContext({
      parsedIntent: "上传文件",
      resolvedObject: "新文件草稿",
      fetchedFacts: [`默认文件名：${draft.name}`, `默认目录：${draft.directory}`],
      missingInfo: ["等待确认文件名 / 目录 / 类型"],
      executionPlan: `补齐表单后执行 → ${driveCommands.upload}`,
      renderPlan: "上传文件表单",
      nextAction: "确认上传文件",
      systemResult: "尚未执行文件上传命令",
    });
    setReplayDecision("上传文件表单", "上传文件前需要先确认文件元信息。", "文件名、目录、文件类型。", "表单补齐后进入真实上传命令。");
    pushAssistant({ type: "drive-upload", draft });
  };

  const updateDriveUploadDraft = (field, value) => {
    setActiveStage("intent");
    setActiveFlow((prev) => {
      if (prev.type !== "drive-upload") return prev;
      const draft = { ...prev.draft, [field]: value };
      setDraftSummary(draft.name);
      updateLastAssistantMessage((message) => (message.type === "drive-upload" ? { ...message, draft } : message));
      patchContext({
        fetchedFacts: [`文件名：${draft.name}`, `目录：${draft.directory}`, `文件类型：${draft.fileType}`],
        missingInfo: ["确认后即可上传文件"],
        nextAction: "点击“上传文件”",
        systemResult: "AI 已接收上传表单更新",
      });
      return { ...prev, draft };
    });
  };

  const executeDriveUpload = (draft) => {
    const newItem = {
      id: `drv${Date.now()}`,
      name: draft.name,
      owner: CURRENT_USER,
      updatedAt: "刚刚",
      location: draft.directory,
      size: "8.6 MB",
      type: draft.fileType,
      sharedWith: [],
    };
    setDriveItems((prev) => [newItem, ...prev]);
    setCurrentTask(`上传完成 · ${newItem.name}`);
    setLastCommand(driveCommands.upload);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(newItem.name);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `上传文件“${newItem.name}”。`);
    addToolLog("上传文件", `${newItem.name} · ${driveCommands.upload}`);
    patchContext({
      parsedIntent: "文件上传已完成",
      resolvedObject: newItem.name,
      fetchedFacts: [`目录：${newItem.location}`, `文件类型：${newItem.type}`, `文件大小：${newItem.size}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${driveCommands.upload}`,
      renderPlan: "成功卡片",
      nextAction: "返回我的文件或继续共享文件",
      systemResult: "系统已完成文件上传",
    });
    setToolPacket("API Command", driveCommands.upload, `输入：name=${draft.name} + directory=${draft.directory} + type=${draft.fileType}`, `输出：文件 ${newItem.name} 已上传。`, "结果收束成成功卡片。");
    setReplayDecision("成功卡片", "上传完成后，用户最需要确认结果。", "文件对象、目录、类型。", "可返回文件列表或继续共享。");
    pushAssistant({
      type: "success",
      title: "文件已上传",
      description: "新文件已经进入你的微盘。",
      summary: `${newItem.name} 已上传到 ${newItem.location}。`,
      actions: [
        { label: "返回我的文件", onClick: () => runActionWithContext("我的文件", "结果卡片按钮", openDriveMine) },
        { label: "共享文件", onClick: () => runActionWithContext(`共享“${newItem.name}”`, "结果卡片按钮", () => startDriveShare(newItem)) },
      ],
    });
    return newItem;
  };

  const confirmDriveUpload = () => {
    if (activeFlow.type !== "drive-upload") return;
    executeDriveUpload(activeFlow.draft);
  };

  const backFromDriveUpload = () => {
    setActiveFlow({ type: "idle" });
    setActiveStage("ai");
    addTrace("流程回退", "用户退出上传文件流程。");
    addToolLog("退出上传表单", "放弃本次文件上传");
    patchContext({
      missingInfo: ["无"],
      nextAction: "继续浏览我的文件或发起其他任务",
      systemResult: "不会执行本次文件上传",
    });
    pushAssistant({ type: "assistant-text", text: "好的，这次先不上传文件。" });
  };

  const startDriveSelection = (mode) => {
    setCurrentTask(mode === "download" ? "选择要下载的文件" : "选择要共享的文件");
    setLastCommand(mode === "download" ? driveCommands.download : driveCommands.share);
    setActiveFlow({ type: "drive-select", mode });
    setSelectedSummary("我的文件");
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `进入${mode === "download" ? "下载" : "共享"}文件选择流程。`);
    addToolLog("读取文件列表", `${mode === "download" ? driveCommands.download : driveCommands.share} · 待选择文件`);
    patchContext({
      parsedIntent: mode === "download" ? "下载文件" : "共享文件",
      resolvedObject: "我的文件",
      fetchedFacts: [`当前共有 ${driveItems.length} 个文件可操作`],
      missingInfo: ["等待用户选择一个文件"],
      executionPlan: `先选文件 → 再执行 ${mode === "download" ? driveCommands.download : driveCommands.share}`,
      renderPlan: "候选文件列表卡片",
      nextAction: "点击一个文件继续操作",
      systemResult: "系统已返回可操作文件列表",
    });
    pushAssistant({ type: "drive-list", title: mode === "download" ? "选择要下载的文件" : "选择要共享的文件", description: "请选择一个文件继续操作。", items: driveItems });
  };

  const executeDriveDownload = (item) => {
    setCurrentTask(`下载完成 · ${item.name}`);
    setLastCommand(driveCommands.download);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(item.name);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `下载文件“${item.name}”。`);
    addToolLog("下载文件", `${item.name} · ${driveCommands.download}`);
    patchContext({
      parsedIntent: "文件下载已完成",
      resolvedObject: item.name,
      fetchedFacts: [`文件类型：${item.type}`, `文件大小：${item.size}`, `来源目录：${item.location}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${driveCommands.download}`,
      renderPlan: "成功卡片",
      nextAction: "返回我的文件或继续共享文件",
      systemResult: "系统已完成文件下载",
    });
    setToolPacket("API Command", driveCommands.download, `输入：file_id=${item.id}`, `输出：文件 ${item.name} 已下载。`, "结果收束成成功卡片。");
    setReplayDecision("成功卡片", "下载完成后，需要明确结果。", "文件对象、类型、大小。", "可继续返回文件列表。");
    pushAssistant({
      type: "success",
      title: "文件已下载",
      description: "文件已经下载到本地默认目录。",
      summary: `${item.name} 下载完成。`,
      actions: [
        { label: "返回我的文件", onClick: () => runActionWithContext("我的文件", "结果卡片按钮", openDriveMine) },
        { label: "共享文件", onClick: () => runActionWithContext(`共享“${item.name}”`, "结果卡片按钮", () => startDriveShare(item)) },
      ],
    });
  };

  const startDriveShare = (item) => {
    const draft = {
      recipients: item.sharedWith.join("、") || "商业化团队",
      permission: "可查看",
    };
    setCurrentTask(`共享文件 · ${item.name}`);
    setLastCommand(driveCommands.share);
    setActiveFlow({ type: "drive-share", id: item.id, draft });
    setSelectedSummary(item.name);
    setDraftSummary(draft.recipients);
    setActiveStage("ai");
    addTrace("AI 编排", `进入共享文件流程，当前文件为“${item.name}”。`);
    addToolLog("进入共享表单", `${item.name} · 待确认共享对象和权限`);
    patchContext({
      parsedIntent: "共享文件",
      resolvedObject: item.name,
      fetchedFacts: [`当前文件：${item.name}`, `默认权限：${draft.permission}`],
      missingInfo: ["等待确认共享对象和权限"],
      executionPlan: `补齐表单后执行 → ${driveCommands.share}`,
      renderPlan: "共享文件表单",
      nextAction: "确认共享文件",
      systemResult: "尚未执行文件共享命令",
    });
    setReplayDecision("共享文件表单", "共享文件前需要确认对象和权限。", "文件对象、共享对象、权限。", "表单补齐后进入真实共享命令。");
    pushAssistant({ type: "drive-share", item, draft });
  };

  const updateDriveShareDraft = (field, value) => {
    setActiveStage("intent");
    setActiveFlow((prev) => {
      if (prev.type !== "drive-share") return prev;
      const draft = { ...prev.draft, [field]: value };
      setDraftSummary(draft.recipients);
      updateLastAssistantMessage((message) => (message.type === "drive-share" ? { ...message, draft } : message));
      patchContext({
        fetchedFacts: [`共享对象：${draft.recipients}`, `权限：${draft.permission}`],
        missingInfo: ["确认后即可共享文件"],
        nextAction: "点击“共享文件”",
        systemResult: "AI 已接收共享表单更新",
      });
      return { ...prev, draft };
    });
  };

  const executeDriveShare = (item, draft) => {
    const recipients = draft.recipients.split(/[、,，]/).map((entry) => entry.trim()).filter(Boolean);
    const updated = { ...item, sharedWith: recipients };
    setDriveItems((prev) => prev.map((entry) => (entry.id === item.id ? updated : entry)));
    setCurrentTask(`共享完成 · ${item.name}`);
    setLastCommand(driveCommands.share);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(item.name);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `共享文件“${item.name}”。`);
    addToolLog("共享文件", `${item.name} · ${driveCommands.share}`);
    patchContext({
      parsedIntent: "文件共享已完成",
      resolvedObject: item.name,
      fetchedFacts: [`共享对象：${recipients.join("、")}`, `权限：${draft.permission}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${driveCommands.share}`,
      renderPlan: "成功卡片",
      nextAction: "返回我的文件或继续下载文件",
      systemResult: "系统已完成文件共享",
    });
    setToolPacket("API Command", driveCommands.share, `输入：file_id=${item.id} + to=${draft.recipients} + permission=${draft.permission}`, `输出：文件 ${item.name} 已共享。`, "结果收束成成功卡片。");
    setReplayDecision("成功卡片", "共享完成后，需要明确共享结果。", "文件对象、共享对象、权限。", "可继续返回文件列表。");
    pushAssistant({
      type: "success",
      title: "文件已共享",
      description: "文件共享已经发送完成。",
      summary: `${item.name} 已共享给 ${recipients.join("、")}，权限 ${draft.permission}。`,
      actions: [
        { label: "返回我的文件", onClick: () => runActionWithContext("我的文件", "结果卡片按钮", openDriveMine) },
        { label: "下载文件", onClick: () => runActionWithContext(`下载“${item.name}”`, "结果卡片按钮", () => executeDriveDownload(updated)) },
      ],
    });
  };

  const confirmDriveShare = () => {
    if (activeFlow.type !== "drive-share") return;
    const item = driveItems.find((entry) => entry.id === activeFlow.id);
    if (!item) return;
    executeDriveShare(item, activeFlow.draft);
  };

  const backFromDriveShare = () => {
    openDriveMine();
  };

  const getDocFilterMeta = (filter) => {
    if (filter === "created") return { title: "我创建的", description: "这里展示由你创建的文档。", command: docsCommands.created };
    if (filter === "shared") return { title: "与我共享", description: "这里展示他人共享给你的文档。", command: docsCommands.shared };
    if (filter === "favorite") return { title: "我收藏的", description: "这里展示你标记收藏的文档。", command: docsCommands.favorite };
    return { title: "全部文档", description: "这里展示当前可访问的全部文档。", command: docsCommands.all };
  };

  const listDocItems = (filter) => {
    if (filter === "created") return docItems.filter((item) => item.owner === CURRENT_USER);
    if (filter === "shared") return docItems.filter((item) => item.sharedWithMe);
    if (filter === "favorite") return docItems.filter((item) => item.favorite);
    return docItems;
  };

  const openDocList = (filter = "all") => {
    const meta = getDocFilterMeta(filter);
    const items = listDocItems(filter);
    setCurrentTask(`查看文档 · ${meta.title}`);
    setLastCommand(meta.command);
    setActiveFlow({ type: "doc-list", filter });
    setSelectedSummary(meta.title);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `进入文档域，读取“${meta.title}”列表。`);
    addToolLog("读取文档列表", `${meta.title} · ${meta.command}`);
    patchContext({
      parsedIntent: `查看${meta.title}`,
      resolvedObject: meta.title,
      fetchedFacts: [`列表共 ${items.length} 篇文档`, `文档域支持创建者/共享/收藏筛选`],
      missingInfo: ["无"],
      executionPlan: `Shortcut → ${meta.command}`,
      renderPlan: "文档列表卡片",
      nextAction: "查看文档详情",
      systemResult: `系统已返回 ${meta.title} 列表`,
    });
    setToolPacket("Shortcut", meta.command, `输入：filter=${filter}`, `输出：${items.length} 篇文档。`, "按文档列表卡片回显。");
    setReplayDecision("文档列表卡片", "文档域先按视图过滤，再进入单篇详情。", "文档集合、创建者、共享和收藏状态。", "继续查看文档详情。");
    pushAssistant({ type: "doc-list", title: meta.title, description: meta.description, items });
  };

  const openDocDetail = (item) => {
    setCurrentTask(`查看文档详情 · ${item.title}`);
    setLastCommand(docsCommands.detail);
    setActiveFlow({ type: "doc-detail", id: item.id });
    setSelectedSummary(item.title);
    setDraftSummary("无");
    setActiveStage("ai");
    addTrace("AI 编排", `锁定文档“${item.title}”，准备读取详情。`);
    addToolLog("读取文档详情", `${item.title} · ${docsCommands.detail}`);
    patchContext({
      parsedIntent: "查询文档详情",
      resolvedObject: item.title,
      fetchedFacts: [`创建者：${item.owner}`, `位置：${item.location}`, `权限：${item.access}`],
      missingInfo: ["无"],
      executionPlan: `API Command → ${docsCommands.detail}`,
      renderPlan: "文档详情卡片",
      nextAction: "返回文档列表",
      systemResult: "系统已返回该文档的完整内容",
    });
    setToolPacket("API Command", docsCommands.detail, `输入：doc_id=${item.id}`, `输出：文档 ${item.title} 的完整信息。`, "按详情卡片回显。");
    setReplayDecision("文档详情卡片", "用户当前最关心的是单篇文档的归属和内容摘要。", "文档对象、位置、权限、摘要。", "可返回文档列表继续筛选。");
    pushAssistant({ type: "doc-detail", item });
  };

  const completeTodo = (item, verb = "已处理") => {
    const updated = { ...item, status: "done" };
    setTodoItems((prev) => prev.map((entry) => (entry.id === item.id ? updated : entry)));
    setCurrentTask(`${verb} · ${item.title}`);
    setLastCommand(item.type === "approval" ? todoCommands.approve : todoCommands.complete);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(updated.title);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `${verb}待办“${item.title}”。`);
    addToolLog(verb, `${item.title} · ${item.type === "approval" ? todoCommands.approve : todoCommands.complete}`);
    patchContext({
      parsedIntent: `待办${verb}`,
      resolvedObject: updated.title,
      fetchedFacts: [`状态：${todoStatusText(updated.status)}`, `类型：${todoTypeText(updated.type)}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${item.type === "approval" ? todoCommands.approve : todoCommands.complete}`,
      renderPlan: "成功卡片",
      nextAction: "返回待处理或继续查看详情",
      systemResult: "系统已更新待办状态",
    });
    setToolPacket("API Command", item.type === "approval" ? todoCommands.approve : todoCommands.complete, `输入：todo_id=${item.id}`, `输出：待办 ${item.title} 已变更为已处理。`, "结果直接收束成成功卡片。");
    setReplayDecision("成功卡片", "待办处理完成后，用户最需要的是确认结果。", "待办对象、处理动作、最新状态。", "可继续返回待办池。");
    pushAssistant({
      type: "success",
      title: item.type === "approval" ? "审批已通过" : "待办已处理",
      description: "系统级待办状态已经更新。",
      summary: `${updated.title} 已标记为${todoStatusText(updated.status)}。`,
      actions: [
        { label: "返回待处理", onClick: () => runActionWithContext("待处理", "结果卡片按钮", () => openTodoList("pending")) },
        { label: "查看详情", onClick: () => runActionWithContext(`查看“${updated.title}”详情`, "结果卡片按钮", () => openTodoDetail(updated)) },
      ],
    });
  };

  const rejectTodo = (item) => {
    const updated = { ...item, status: "rejected" };
    setTodoItems((prev) => prev.map((entry) => (entry.id === item.id ? updated : entry)));
    setCurrentTask(`已拒绝 · ${item.title}`);
    setLastCommand(todoCommands.reject);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(updated.title);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `拒绝审批“${item.title}”。`);
    addToolLog("已拒绝", `${item.title} · ${todoCommands.reject}`);
    patchContext({
      parsedIntent: "审批已拒绝",
      resolvedObject: updated.title,
      fetchedFacts: [`状态：${todoStatusText(updated.status)}`, `类型：${todoTypeText(updated.type)}`],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${todoCommands.reject}`,
      renderPlan: "成功卡片",
      nextAction: "返回待处理或继续查看详情",
      systemResult: "系统已更新审批状态为已拒绝",
    });
    setToolPacket("API Command", todoCommands.reject, `输入：todo_id=${item.id}`, `输出：审批 ${item.title} 已拒绝。`, "结果直接收束成成功卡片。");
    setReplayDecision("成功卡片", "审批拒绝完成后，需要给用户明确结果。", "审批对象、处理动作、最新状态。", "可继续返回待办池。");
    pushAssistant({
      type: "success",
      title: "审批已拒绝",
      description: "该审批已经更新为拒绝状态。",
      summary: `${updated.title} 已标记为${todoStatusText(updated.status)}。`,
      tone: "red",
      actions: [
        { label: "返回待处理", onClick: () => runActionWithContext("待处理", "结果卡片按钮", () => openTodoList("pending")) },
        { label: "查看详情", onClick: () => runActionWithContext(`查看“${updated.title}”详情`, "结果卡片按钮", () => openTodoDetail(updated)) },
      ],
    });
  };

  const startApprovalCreate = () => {
    const draft = {
      title: "新增采购审批",
      template: "通用审批",
      approvers: "直属经理、财务BP",
      cc: "项目群负责人",
      amount: "5000 元",
      detail: "用于团队工具采购，请在本周内完成审批。",
    };
    setCurrentTask("发起审批");
    setLastCommand(todoCommands.createApproval);
    setActiveFlow({ type: "approval-create", draft });
    setSelectedSummary("新审批草稿");
    setDraftSummary(`${draft.title} · ${draft.amount}`);
    setActiveStage("ai");
    addTrace("AI 编排", "进入发起审批流程。");
    addToolLog("进入审批表单", `${draft.title} · 待确认审批参数`);
    patchContext({
      parsedIntent: "发起审批",
      resolvedObject: "新审批草稿",
      fetchedFacts: [`模板：${draft.template}`, `审批人：${draft.approvers}`],
      missingInfo: ["等待确认标题 / 审批人 / 金额 / 说明"],
      executionPlan: `补齐表单后执行 → ${todoCommands.createApproval}`,
      renderPlan: "发起审批表单",
      nextAction: "确认发起审批",
      systemResult: "尚未执行审批创建命令",
    });
    setReplayDecision("发起审批表单", "发起审批前需要先补齐完整参数。", "审批模板、审批人、金额、说明。", "表单补齐后进入真实创建命令。");
    pushAssistant({ type: "approval-create", draft });
  };

  const updateApprovalDraft = (field, value) => {
    setActiveStage("intent");
    setActiveFlow((prev) => {
      if (prev.type !== "approval-create") return prev;
      const draft = { ...prev.draft, [field]: value };
      setDraftSummary(`${draft.title} · ${draft.amount}`);
      updateLastAssistantMessage((message) => (message.type === "approval-create" ? { ...message, draft } : message));
      patchContext({
        fetchedFacts: [`审批标题：${draft.title}`, `审批人：${draft.approvers}`, `金额：${draft.amount}`],
        missingInfo: ["确认后即可发起审批"],
        nextAction: "点击“发起审批”",
        systemResult: "AI 已接收审批表单更新",
      });
      return { ...prev, draft };
    });
  };

  const executeApprovalCreate = (draft) => {
    const newItem = {
      id: `td${Date.now()}`,
      title: `审批：${draft.title}`,
      summary: `你发起了一条新的审批，当前审批人：${draft.approvers}。`,
      detail: draft.detail,
      type: "approval",
      status: "pending",
      sender: CURRENT_USER,
      owner: draft.template,
      approvers: draft.approvers.split(/[、,，]/).map((item) => item.trim()).filter(Boolean),
      time: "刚刚",
      amount: draft.amount,
      tags: ["审批", "新发起"],
    };
    setTodoItems((prev) => [newItem, ...prev]);
    setCurrentTask(`审批已发起 · ${draft.title}`);
    setLastCommand(todoCommands.createApproval);
    setActiveFlow({ type: "idle" });
    setSelectedSummary(newItem.title);
    setDraftSummary("无");
    setActiveStage("tool");
    addTrace("AI 执行", `发起审批“${draft.title}”。`);
    addToolLog("发起审批", `${draft.title} · ${todoCommands.createApproval}`);
    patchContext({
      parsedIntent: "审批发起已完成",
      resolvedObject: newItem.title,
      fetchedFacts: [`审批人：${draft.approvers}`, `抄送：${draft.cc}`, `金额：${draft.amount}`, newItem.approvers.includes(CURRENT_USER) ? "当前审批链包含我，仍会进入待处理" : "当前审批链不包含我，会进入“我发起的”"],
      missingInfo: ["无"],
      executionPlan: `已执行 → ${todoCommands.createApproval}`,
      renderPlan: "成功卡片",
      nextAction: newItem.approvers.includes(CURRENT_USER) ? "查看审批详情或返回待处理" : "查看审批详情或返回我发起的",
      systemResult: "系统已创建新的审批待办",
    });
    setToolPacket("API Command", todoCommands.createApproval, `输入：标题=${draft.title} + 模板=${draft.template} + 审批人=${draft.approvers}`, `输出：系统创建了新的审批待办 ${newItem.title}。`, "结果收束成成功卡片，并允许继续查看。");
    setReplayDecision("成功卡片", "审批创建完成后，需要给用户一个明确结果。", "审批对象、审批人、金额、抄送信息。", newItem.approvers.includes(CURRENT_USER) ? "可查看详情或返回待处理。" : "可查看详情或返回我发起的。");
    pushAssistant({
      type: "success",
      title: "审批已发起",
      description: "新的审批已经进入统一待办流。",
      summary: `${newItem.title} 已提交，审批人 ${draft.approvers}，抄送 ${draft.cc}。${newItem.approvers.includes(CURRENT_USER) ? "因为审批链包含我，这条审批也会进入待处理。" : "这条审批会进入“我发起的”，等待他人审核。"} `,
      actions: [
        { label: "查看详情", onClick: () => runActionWithContext(`查看“${newItem.title}”详情`, "结果卡片按钮", () => openTodoDetail(newItem)) },
        { label: newItem.approvers.includes(CURRENT_USER) ? "返回待处理" : "返回我发起的", onClick: () => runActionWithContext(newItem.approvers.includes(CURRENT_USER) ? "待处理" : "我发起的", "结果卡片按钮", () => openTodoList(newItem.approvers.includes(CURRENT_USER) ? "pending" : "initiated")) },
      ],
    });
    return newItem;
  };

  const confirmApprovalCreate = () => {
    if (activeFlow.type !== "approval-create") return;
    executeApprovalCreate(activeFlow.draft);
  };

  const backFromApprovalCreate = () => {
    setActiveFlow({ type: "idle" });
    setActiveStage("ai");
    addTrace("流程回退", "用户退出发起审批流程。");
    addToolLog("退出审批表单", "放弃本次审批发起");
    patchContext({
      missingInfo: ["无"],
      nextAction: "继续浏览待办或发起其他任务",
      systemResult: "不会执行本次审批创建",
    });
    pushAssistant({ type: "assistant-text", text: "好的，这次先不发起审批。" });
  };

  const buildGuiPresetCommand = () => {
    if (activeFlow.type === "schedule-edit") {
      const item = scheduleItems.find((entry) => entry.id === activeFlow.id);
      if (!item) return null;
      const text = `请把“${item.title}”这条日程修改为：标题“${activeFlow.draft.title}”，时间 ${activeFlow.draft.start} - ${activeFlow.draft.end}，地点“${activeFlow.draft.location}”，提醒“${activeFlow.draft.reminder}”。`;
      return {
        text,
        onSend: () => submitFromCard(text, "GUI预设指令", confirmScheduleEdit),
      };
    }

    if (activeFlow.type === "schedule-cancel") {
      const item = scheduleItems.find((entry) => entry.id === activeFlow.id);
      if (!item) return null;
      const text = `请取消“${item.title}”这条日程，取消原因是“${activeFlow.reason}”。`;
      return {
        text,
        onSend: () => submitFromCard(text, "GUI预设指令", confirmCancel),
      };
    }

    if (activeFlow.type === "schedule-create") {
      const text = `请新建一条日程：标题“${activeFlow.draft.title}”，时间“${activeFlow.draft.slotLabel}”，地点“${activeFlow.draft.location}”，参与人“${activeFlow.draft.attendees}”。`;
      return {
        text,
        onSend: () => submitFromCard(text, "GUI预设指令", confirmScheduleCreate),
      };
    }

    if (activeFlow.type === "meeting-start") {
      const text = `请现在发起一场会议：标题“${activeFlow.draft.title}”，参会人“${activeFlow.draft.participants}”，会议方式“${activeFlow.draft.room}”。`;
      return {
        text,
        onSend: () => submitFromCard(text, "GUI预设指令", confirmMeetingForm),
      };
    }

    if (activeFlow.type === "meeting-book") {
      const text = `请预约一场会议：标题“${activeFlow.draft.title}”，时间“${activeFlow.draft.slotLabel}”，参会人“${activeFlow.draft.participants}”，会议方式“${activeFlow.draft.room}”。`;
      return {
        text,
        onSend: () => submitFromCard(text, "GUI预设指令", confirmMeetingForm),
      };
    }

    if (activeFlow.type === "approval-create") {
      const text = `请发起一条审批：标题“${activeFlow.draft.title}”，审批模板“${activeFlow.draft.template}”，审批人“${activeFlow.draft.approvers}”，抄送“${activeFlow.draft.cc}”，金额“${activeFlow.draft.amount}”，说明“${activeFlow.draft.detail}”。`;
      return {
        text,
        onSend: () => submitFromCard(text, "GUI预设指令", confirmApprovalCreate),
      };
    }

    if (activeFlow.type === "mail-create") {
      const text = `请新建一封邮件：收件人“${activeFlow.draft.to}”，抄送“${activeFlow.draft.cc}”，主题“${activeFlow.draft.subject}”，内容“${activeFlow.draft.body}”。`;
      return {
        text,
        onSend: () => submitFromCard(text, "GUI预设指令", confirmMailCreate),
      };
    }

    if (activeFlow.type === "drive-upload") {
      const text = `请上传一个文件：文件名“${activeFlow.draft.name}”，目录“${activeFlow.draft.directory}”，文件类型“${activeFlow.draft.fileType}”。`;
      return {
        text,
        onSend: () => submitFromCard(text, "GUI预设指令", confirmDriveUpload),
      };
    }

    if (activeFlow.type === "drive-share") {
      const item = driveItems.find((entry) => entry.id === activeFlow.id);
      if (!item) return null;
      const text = `请共享“${item.name}”这个文件给“${activeFlow.draft.recipients}”，权限“${activeFlow.draft.permission}”。`;
      return {
        text,
        onSend: () => submitFromCard(text, "GUI预设指令", confirmDriveShare),
      };
    }

    if (activeFlow.type === "notify") {
      const title = activeFlow.targetType === "schedule"
        ? scheduleItems.find((entry) => entry.id === activeFlow.itemId)?.title
        : activeFlow.targetType === "meeting"
          ? meetingItems.find((entry) => entry.id === activeFlow.itemId)?.title
          : recordItems.find((entry) => entry.id === activeFlow.itemId)?.title;
      const text = `请把这条通知发送出去：对象“${title || "当前对象"}”，接收人“${activeFlow.targetText}”，内容“${activeFlow.text}”。`;
      return {
        text,
        onSend: () => submitFromCard(text, "GUI预设指令", sendNotify),
      };
    }

    return null;
  };

  const handleAction = (action, payload) => {
    if (action === "schedule-detail") return runActionWithContext(`查看“${payload.title}”详情`, "日程卡片按钮", () => openScheduleDetail(payload));
    if (action === "schedule-edit") return runActionWithContext(`修改“${payload.title}”`, "日程卡片按钮", () => startScheduleEdit(payload));
    if (action === "schedule-notify") return runActionWithContext(`通知“${payload.title}”的参与人`, "日程卡片按钮", () => openNotifyDraftForSchedule(payload, `各位好，关于“${payload.title}”有新的安排，请查看最新日程详情。`));
    if (action === "schedule-cancel") return runActionWithContext(`取消“${payload.title}”`, "日程卡片按钮", () => startScheduleCancel(payload));
    if (action === "meeting-detail") return runActionWithContext(`查看“${payload.title}”详情`, "会议卡片按钮", () => openMeetingDetail(payload));
    if (action === "meeting-join") return runActionWithContext(`加入“${payload.title}”`, "会议卡片按钮", () => joinMeeting(payload));
    if (action === "meeting-record") return runActionWithContext(`查看“${payload.title}”会议记录`, "会议卡片按钮", () => openRecordByMeeting(payload));
    if (action === "linked-schedule") {
      const linked = scheduleItems.find((item) => item.id === payload.linkedScheduleId);
      if (linked) return runActionWithContext(`查看“${linked.title}”详情`, "会议详情按钮", () => openScheduleDetail(linked));
    }
    if (action === "todo-detail") return runActionWithContext(`查看“${payload.title}”详情`, "待办卡片按钮", () => openTodoDetail(payload));
    if (action === "todo-approve") return runActionWithContext(`同意“${payload.title}”`, "待办详情按钮", () => completeTodo(payload, "已通过"));
    if (action === "todo-reject") return runActionWithContext(`拒绝“${payload.title}”`, "待办详情按钮", () => rejectTodo(payload));
    if (action === "todo-complete") return runActionWithContext(`处理“${payload.title}”`, "待办详情按钮", () => completeTodo(payload, "已处理"));
    if (action === "mail-detail") return runActionWithContext(`查看“${payload.subject}”详情`, "邮箱卡片按钮", () => openMailDetail(payload));
    if (action === "drive-download") return runActionWithContext(`下载“${payload.name}”`, "微盘卡片按钮", () => executeDriveDownload(payload));
    if (action === "drive-share") return runActionWithContext(`共享“${payload.name}”`, "微盘卡片按钮", () => startDriveShare(payload));
    if (action === "doc-detail") return runActionWithContext(`查看“${payload.title}”详情`, "文档卡片按钮", () => openDocDetail(payload));
    if (action === "record-summary") return runActionWithContext(`为“${payload.title}”生成摘要`, "会议记录卡片按钮", () => handleRecordAction("record-summary", payload));
    if (action === "record-send") return runActionWithContext(`发送“${payload.title}”会议记录`, "会议记录卡片按钮", () => handleRecordAction("record-send", payload));
  };

  const shouldDelayCliReveal = (_, commandHint) => Boolean(commandHint);

  const dispatchIntent = (intent, source, callback) => {
    const commandHint = inferUserCommand(intent);
    const shouldDelay = shouldDelayCliReveal(source, commandHint);
    const messageId = pushUser(intent, source, {
      commandHint,
      showCommandHint: !shouldDelay && Boolean(commandHint),
      isRecognizing: shouldDelay,
    });

    const run = () => {
      registerTrigger(intent, source);
      callback();
    };

    if (!shouldDelay) {
      run();
      return;
    }

    window.setTimeout(() => {
      updateMessageById(messageId, (message) => ({
        ...message,
        isRecognizing: false,
        showCommandHint: true,
      }));
      window.setTimeout(() => {
        run();
      }, 180);
    }, 1000);
  };

  const runActionWithContext = (intent, source, callback) => {
    dispatchIntent(intent, source, callback);
  };

  const submitFromCard = (intent, source, callback) => {
    dispatchIntent(intent, source, callback);
  };

  const processSelectionReply = (text) => {
    if (activeFlow.type === "select-schedule") {
      const candidates = scheduleItems.filter((item) => activeFlow.candidateIds.includes(item.id));
      const choice = resolveChoiceFromText(text, candidates);
      if (choice) {
        chooseScheduleCandidate(choice, activeFlow.mode);
      } else {
        pushAssistant({ type: "assistant-text", text: "我还没识别出你要选哪一条日程。你可以点击卡片，或直接回复候选日程名称。" });
      }
      return true;
    }
    if (activeFlow.type === "select-join-meeting") {
      const candidates = meetingItems.filter((item) => activeFlow.candidateIds.includes(item.id));
      const choice = resolveChoiceFromText(text, candidates);
      if (choice) {
        joinMeeting(choice);
      } else {
        pushAssistant({ type: "assistant-text", text: "我还没识别出你要加入哪一个会议。你可以点击卡片，或直接回复会议名称。" });
      }
      return true;
    }
    if (activeFlow.type === "select-record") {
      const candidates = recordItems.filter((item) => activeFlow.candidateIds.includes(item.id));
      const choice = resolveChoiceFromText(text, candidates);
      if (choice) {
        openRecordDetail(choice);
      } else {
        pushAssistant({ type: "assistant-text", text: "我还没识别出你要查看哪一条会议记录。你可以点击卡片，或直接回复记录名称。" });
      }
      return true;
    }
    return false;
  };

  const handleDirectCommand = (intent) => {
    const respondFailure = (parsedIntent, message) => {
      setActiveStage("ai");
      addTrace("AI 反馈", message);
      addToolLog("指令未执行", message);
      patchContext({
        parsedIntent,
        missingInfo: ["无"],
        nextAction: "请检查对象名称和参数后重新发送",
        systemResult: "本次未执行任何写操作",
      });
      pushAssistant({ type: "assistant-text", text: message });
    };

    if (intent.type === "schedule-edit") {
      const item = findItemByTitle(scheduleItems, intent.sourceTitle);
      if (!item) {
        respondFailure("修改日程对象", `没有找到“${intent.sourceTitle}”这条日程，所以这次不会执行修改。`);
        return true;
      }
      executeScheduleEdit(item, intent.draft);
      return true;
    }

      if (intent.type === "schedule-cancel") {
      const item = findItemByTitle(scheduleItems, intent.title);
      if (!item) {
        respondFailure("取消日程对象", `没有找到“${intent.title}”这条日程，所以这次不会执行取消。`);
        return true;
      }
      executeScheduleCancel(item, intent.reason);
      return true;
    }

    if (intent.type === "schedule-create") {
      if (!resolveSlotBase(intent.slotLabel)) {
        respondFailure("新建日程", `暂时无法识别时间“${intent.slotLabel}”，所以这次不会执行新建日程。`);
        return true;
      }
      executeScheduleCreate(intent.draft);
      return true;
    }

    if (intent.type === "meeting-start") {
      executeMeetingStart(intent.draft);
      return true;
    }

    if (intent.type === "meeting-book") {
      if (!resolveSlotBase(intent.slotLabel)) {
        respondFailure("预约会议", `暂时无法识别时间“${intent.slotLabel}”，所以这次不会执行预约会议。`);
        return true;
      }
      executeMeetingBook(intent.draft);
      return true;
    }

    if (intent.type === "meeting-freebusy") {
      startFreeSlotFlow("meeting", {
        users: intent.request.users,
        rangeLabel: intent.request.rangeLabel,
        slots: intent.request.slots,
        defaultMeetingDraft: {
          title: intent.request.title,
          participants: intent.request.users.join("、"),
          room: intent.request.room,
        },
      });
      return true;
    }

    if (intent.type === "approval-create") {
      executeApprovalCreate(intent.draft);
      return true;
    }

    if (intent.type === "mail-create") {
      executeMailCreate(intent.draft);
      return true;
    }

    if (intent.type === "drive-upload") {
      executeDriveUpload(intent.draft);
      return true;
    }

    if (intent.type === "drive-share") {
      const item = findItemByTitle(driveItems, intent.fileName);
      if (!item) {
        respondFailure("共享文件", `没有找到“${intent.fileName}”这个文件，所以这次不会执行共享。`);
        return true;
      }
      executeDriveShare(item, intent.draft);
      return true;
    }

    if (intent.type === "drive-download") {
      const item = findItemByTitle(driveItems, intent.fileName);
      if (!item) {
        respondFailure("下载文件", `没有找到“${intent.fileName}”这个文件，所以这次不会执行下载。`);
        return true;
      }
      executeDriveDownload(item);
      return true;
    }

    if (intent.type === "todo-approve") {
      const item = findItemByTitle(todoItems, intent.title);
      if (!item) {
        respondFailure("审批处理", `没有找到“${intent.title}”这条待办，所以这次不会执行审批。`);
        return true;
      }
      if (item.type !== "approval") {
        respondFailure("审批处理", `“${item.title}”不是审批单，不能执行同意操作。`);
        return true;
      }
      if (!canCurrentUserProcessTodo(item)) {
        respondFailure("审批处理", `“${item.title}”当前不需要你审批。只有审批链包含你时，才会进入待处理。`);
        return true;
      }
      completeTodo(item, "已通过");
      return true;
    }

    if (intent.type === "todo-reject") {
      const item = findItemByTitle(todoItems, intent.title);
      if (!item) {
        respondFailure("审批处理", `没有找到“${intent.title}”这条待办，所以这次不会执行拒绝。`);
        return true;
      }
      if (item.type !== "approval") {
        respondFailure("审批处理", `“${item.title}”不是审批单，不能执行拒绝操作。`);
        return true;
      }
      if (!canCurrentUserProcessTodo(item)) {
        respondFailure("审批处理", `“${item.title}”当前不需要你审批。只有审批链包含你时，才会进入待处理。`);
        return true;
      }
      rejectTodo(item);
      return true;
    }

    if (intent.type === "todo-complete") {
      const item = findItemByTitle(todoItems, intent.title);
      if (!item) {
        respondFailure("事项处理", `没有找到“${intent.title}”这条待办，所以这次不会执行处理。`);
        return true;
      }
      if (item.type !== "task") {
        respondFailure("事项处理", `“${item.title}”不是事项待办，不能执行“处理”操作。`);
        return true;
      }
      if (!canCurrentUserProcessTodo(item)) {
        respondFailure("事项处理", `“${item.title}”当前不在你的待处理列表里，不能直接处理。`);
        return true;
      }
      completeTodo(item, "已处理");
      return true;
    }

    return false;
  };

  const handleCommand = (text, source = "对话输入") => {
    const value = text.trim();
    if (!value) return;
    setInput("");

    const isTopLevelCommand =
      value.includes("今日日程") ||
      value.includes("今天安排") ||
      value === "修改日程" ||
      value.includes("修改日程") ||
      value === "取消日程" ||
      value.includes("取消日程") ||
      value.includes("空闲") ||
      value.includes("共同空闲") ||
      value.includes("新建日程") ||
      value.includes("发起会议") ||
      value.includes("加入会议") ||
      value.includes("预约会议") ||
      value.includes("会议记录") ||
      value.includes("全部待办") ||
      value.includes("待处理") ||
      value.includes("我发起的") ||
      value.includes("已处理") ||
      value.includes("抄送我") ||
      value.includes("发起审批") ||
      value.includes("收件箱") ||
      value.includes("新建邮件") ||
      value.includes("我的文件") ||
      value.includes("上传文件") ||
      value.includes("下载文件") ||
      value.includes("共享文件") ||
      value.includes("全部文档") ||
      value.includes("我创建的") ||
      value.includes("与我共享") ||
      value.includes("我收藏的");

    dispatchIntent(value, source, () => {
      if (!isTopLevelCommand && processSelectionReply(value)) {
        return;
      }

      const directIntent = parseDirectIntent(value);
      if (directIntent && handleDirectCommand(directIntent)) {
        return;
      }

      if (!activeDomainConfig?.actions?.length) {
        setActiveStage("ai");
        addTrace("AI 反馈", `${activeDomainConfig?.label || "当前业务域"}目前只开放入口原型。`);
        patchContext({
          parsedIntent: `${activeDomainConfig?.label || "当前业务域"}入口访问`,
          resolvedObject: activeDomainConfig?.label || "当前业务域",
          fetchedFacts: [`当前业务域：${activeDomainConfig?.label || "当前业务域"}`, "内部功能暂未展开"],
          missingInfo: ["等待后续补充该业务域的具体能力"],
          executionPlan: "当前阶段仅做入口原型，不执行内部 CLI / Tool 流程",
          renderPlan: "入口占位回复",
          nextAction: "可切换到其他业务域，或等待该业务域后续建设",
          systemResult: "未发起系统调用",
        });
        pushAssistant({ type: "assistant-text", text: `${activeDomainConfig?.label || "当前业务域"}目前只做入口原型，里面的具体功能还没有展开。你可以先切换到其他业务域继续体验。` });
        return;
      }

      if (value.includes("今日日程") || value.includes("今天安排")) return openTodaySchedules();
      if (value === "修改日程" || value.includes("修改日程")) return startScheduleSelect("edit");
      if (value === "取消日程" || value.includes("取消日程")) return startScheduleSelect("cancel");
      if (value.includes("空闲") || value.includes("共同空闲")) {
        const freebusyTarget = /会议|开会/.test(value) ? "meeting" : activeDomain === "meeting" ? "meeting" : "schedule";
        return startFreeSlotFlow(freebusyTarget);
      }
      if (value.includes("新建日程")) return startScheduleCreate();
      if (value.includes("发起会议")) return startMeetingNow();
      if (value.includes("加入会议")) return startJoinMeetingSelection();
      if (value.includes("预约会议")) return startFreeSlotFlow("meeting");
      if (value.includes("会议记录")) return openRecordList();
      if (value.includes("全部待办")) return openTodoList("all");
      if (value.includes("待处理")) return openTodoList("pending");
      if (value.includes("我发起的")) return openTodoList("initiated");
      if (value.includes("已处理")) return openTodoList("done");
      if (value.includes("抄送我")) return openTodoList("cc");
      if (value.includes("发起审批")) return startApprovalCreate();
      if (value.includes("收件箱")) return openMailInbox();
      if (value.includes("新建邮件")) return startMailCreate();
      if (value.includes("我的文件")) return openDriveMine();
      if (value.includes("上传文件")) return startDriveUpload();
      if (value.includes("下载文件")) return startDriveSelection("download");
      if (value.includes("共享文件")) return startDriveSelection("share");
      if (value.includes("全部文档")) return openDocList("all");
      if (value.includes("我创建的")) return openDocList("created");
      if (value.includes("与我共享")) return openDocList("shared");
      if (value.includes("我收藏的")) return openDocList("favorite");

      const scheduleHit = scheduleItems.find((item) => normalizeText(value).includes(normalizeText(item.title)));
      if (scheduleHit) return openScheduleDetail(scheduleHit);
      const meetingHit = meetingItems.find((item) => normalizeText(value).includes(normalizeText(item.title)));
      if (meetingHit) return openMeetingDetail(meetingHit);
      const recordHit = recordItems.find((item) => normalizeText(value).includes(normalizeText(item.title)));
      if (recordHit) return openRecordDetail(recordHit);
      const todoHit = todoItems.find((item) => normalizeText(value).includes(normalizeText(item.title)));
      if (todoHit) return openTodoDetail(todoHit);
      const mailHit = mailItems.find((item) => normalizeText(value).includes(normalizeText(item.subject)));
      if (mailHit) return openMailDetail(mailHit);
      const driveHit = driveItems.find((item) => normalizeText(value).includes(normalizeText(item.name)));
      if (driveHit) return openDriveMine();
      const docHit = docItems.find((item) => normalizeText(value).includes(normalizeText(item.title)));
      if (docHit) return openDocDetail(docHit);

      setActiveStage("ai");
      addTrace("AI 反馈", "当前 Demo 覆盖通用、待办、邮箱、微盘、文档五个业务域。");
      patchContext({
        parsedIntent: "当前 Demo 尚未覆盖该任务",
        missingInfo: ["需要换成日程、会议、待办、邮箱或文档场景内的演示用例"],
        nextAction: "尝试查询今日日程、加入会议、全部待办、收件箱、全部文档或发起审批",
        systemResult: "未发起任何系统调用",
      });
      pushAssistant({ type: "assistant-text", text: "这个 Demo 目前覆盖五个业务域：通用、待办、邮箱、微盘、文档。你可以试试：查询今日日程、发起会议、全部待办、收件箱、我的文件、全部文档、我创建的、与我共享、我收藏的、发起审批。" });
    });
  };

  const guiPresetCommand = buildGuiPresetCommand();

  useEffect(() => {
    if (guiPresetCommand?.text) {
      setInput(guiPresetCommand.text);
    }
  }, [guiPresetCommand?.text]);

  return (
    <div className="h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_#dbeafe,_#eff6ff_40%,_#eef6ff_72%,_#f8fbff)] p-4 md:p-6">
      <div className="mx-auto grid h-full max-w-[1960px] gap-4 xl:grid-cols-[270px_minmax(0,1.95fr)_120px_380px]">
        <Card className="flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border border-blue-100/80 bg-white/90 shadow-[0_20px_60px_rgba(59,130,246,0.12)] backdrop-blur">
          <ScrollArea className="min-h-0 flex-1">
            <CardContent className="space-y-4 pb-6 pt-4">
              <div className="space-y-2 pt-1">
                {domainOrder.map((domain) => {
                  const config = domainRegistry[domain];
                  if (!config) return null;
                  return (
                    <DomainButton
                      key={domain}
                      active={activeDomain === domain}
                      icon={config.icon}
                      label={config.label}
                      onClick={() => switchDomain(domain)}
                      onDragStart={() => setDraggingDomain(domain)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        moveDomain(draggingDomain, domain);
                        setDraggingDomain(null);
                      }}
                      isDragging={draggingDomain === domain}
                    />
                  );
                })}
              </div>
              <Separator />
              <div className="grid gap-3">
                {activeDomain === "general" ? (
                  <>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">今日日程</div>
                      <div className="mt-1 text-2xl font-semibold text-slate-900">{scheduleCountToday}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">进行中会议</div>
                      <div className="mt-1 text-2xl font-semibold text-emerald-600">{meetingLiveCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">待开始会议</div>
                      <div className="mt-1 text-2xl font-semibold text-blue-600">{meetingScheduledCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">会议记录</div>
                      <div className="mt-1 text-2xl font-semibold text-slate-900">{meetingRecordCount}</div>
                    </div>
                  </>
                ) : activeDomain === "todo" ? (
                  <>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">待处理</div>
                      <div className="mt-1 text-2xl font-semibold text-amber-600">{todoPendingCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">我发起的</div>
                      <div className="mt-1 text-2xl font-semibold text-sky-600">{todoInitiatedCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">已处理</div>
                      <div className="mt-1 text-2xl font-semibold text-emerald-600">{todoDoneCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">抄送我</div>
                      <div className="mt-1 text-2xl font-semibold text-blue-600">{todoCcCount}</div>
                    </div>
                  </>
                ) : activeDomain === "mail" ? (
                  <>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">收件箱</div>
                      <div className="mt-1 text-2xl font-semibold text-slate-900">{mailInboxCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">未读邮件</div>
                      <div className="mt-1 text-2xl font-semibold text-amber-600">{mailUnreadCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">今日收到</div>
                      <div className="mt-1 text-2xl font-semibold text-blue-600">{mailTodayCount}</div>
                    </div>
                  </>
                ) : activeDomain === "drive" ? (
                  <>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">我的文件</div>
                      <div className="mt-1 text-2xl font-semibold text-slate-900">{driveMyCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">已共享</div>
                      <div className="mt-1 text-2xl font-semibold text-blue-600">{driveSharedCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">今日更新</div>
                      <div className="mt-1 text-2xl font-semibold text-emerald-600">{driveRecentCount}</div>
                    </div>
                  </>
                ) : activeDomain === "docs" ? (
                  <>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">全部文档</div>
                      <div className="mt-1 text-2xl font-semibold text-slate-900">{docsAllCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">与我共享</div>
                      <div className="mt-1 text-2xl font-semibold text-blue-600">{docsSharedCount}</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">我收藏的</div>
                      <div className="mt-1 text-2xl font-semibold text-amber-600">{docsFavoriteCount}</div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">业务域状态</div>
                      <div className="mt-1 text-lg font-semibold text-slate-900">入口已开放</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">内部功能</div>
                      <div className="mt-1 text-lg font-semibold text-slate-600">待建设</div>
                    </div>
                    <div className="rounded-2xl border bg-white p-4">
                      <div className="text-xs text-slate-500">当前模块</div>
                      <div className="mt-1 text-lg font-semibold text-slate-900">{activeDomainConfig?.label}</div>
                    </div>
                  </>
                )}
              </div>
              <Separator />
              <div>
                <div className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">自然语言示例</div>
                <div className="space-y-2">
                  {currentExamples.length > 0 ? currentExamples.map((example) => (
                    <button
                      key={example}
                      onClick={() => handleCommand(example, "左侧示例")}
                      className="w-full rounded-2xl border bg-white p-3 text-left text-xs leading-5 text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
                    >
                      {example}
                    </button>
                  )) : (
                    <div className="rounded-2xl border bg-white p-3 text-xs leading-5 text-slate-500">
                      当前业务域暂未配置自然语言演示示例。
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </ScrollArea>
        </Card>

        <Card className="flex h-full min-h-0 flex-col overflow-hidden rounded-3xl border border-blue-100/80 bg-white/90 shadow-[0_20px_60px_rgba(59,130,246,0.12)] backdrop-blur">
          <div className="border-b border-blue-100 bg-gradient-to-r from-blue-50 to-cyan-50/70 px-5 py-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-[0_10px_24px_rgba(59,130,246,0.25)]">
                    <Bot className="h-5 w-5" />
                  </span>
                  <div className="text-lg font-semibold uppercase tracking-[0.16em] text-slate-900">VV AI</div>
                </div>
                <label className="relative block min-w-[220px] max-w-[280px]">
                  <select
                    value={activeCompany}
                    onChange={(e) => setActiveCompany(e.target.value)}
                    className="h-11 w-full appearance-none rounded-2xl border border-blue-200 bg-white/90 pl-4 pr-11 text-sm text-slate-700 shadow-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
                  >
                    {companyOptions.map((company) => (
                      <option key={company} value={company}>{company}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge className="rounded-full bg-blue-600">{activeDomainConfig?.label}</Badge>
              </div>
            </div>
          </div>

          <ScrollArea className="min-h-0 flex-1 bg-[radial-gradient(circle_at_top,_#ffffff,_#f8fafc_55%,_#eef2ff)] px-5 py-5 md:px-7">
            <div className="space-y-4">
              <AnimatePresence initial={false}>
                {messages.map((message) => (
                  <motion.div key={message.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                    <MessageRenderer
                      message={message}
                      scheduleItems={scheduleItems}
                      isConsumed={consumedMessageIds.has(message.id)}
                      onConsumeCard={consumeMessageCard}
                      onAction={handleAction}
                      onScheduleEditChange={updateScheduleEditDraft}
                      onScheduleEditBack={backToScheduleEdit}
                      onScheduleEditConfirm={() => {
                        if (activeFlow.type !== "schedule-edit") return;
                        const item = scheduleItems.find((entry) => entry.id === activeFlow.id);
                        if (!item) return;
                        submitFromCard(`请把“${item.title}”这条日程修改为：标题“${activeFlow.draft.title}”，时间 ${activeFlow.draft.start} - ${activeFlow.draft.end}，地点“${activeFlow.draft.location}”，提醒“${activeFlow.draft.reminder}”。`, "日程编辑卡片", confirmScheduleEdit);
                      }}
                      onNotifySend={() => {
                        if (activeFlow.type !== "notify") return;
                        const title = activeFlow.targetType === "schedule"
                          ? scheduleItems.find((entry) => entry.id === activeFlow.itemId)?.title
                          : activeFlow.targetType === "meeting"
                            ? meetingItems.find((entry) => entry.id === activeFlow.itemId)?.title
                            : recordItems.find((entry) => entry.id === activeFlow.itemId)?.title;
                        submitFromCard(`请把这条通知发送出去：对象“${title || "当前对象"}”，接收人“${activeFlow.targetText}”，内容“${activeFlow.text}”。`, "通知草稿卡片", sendNotify);
                      }}
                      onNotifySkip={skipNotify}
                      onNotifyEdit={editNotifyText}
                      onCancelReason={updateCancelReason}
                      onCancelConfirm={() => {
                        if (activeFlow.type === "schedule-cancel") {
                          const item = scheduleItems.find((entry) => entry.id === activeFlow.id);
                          if (!item) return;
                          submitFromCard(`请取消“${item.title}”这条日程，取消原因是“${activeFlow.reason}”。`, "取消确认卡片", confirmCancel);
                        }
                      }}
                      onCancelBack={cancelBack}
                      onChooseSlot={chooseSlot}
                      onFreeSlotBack={() => pushAssistant({ type: "assistant-text", text: "好的，已退出当前时间选择流程。" })}
                      onScheduleCreateChange={updateScheduleCreateDraft}
                      onScheduleCreateConfirm={() => {
                        if (activeFlow.type !== "schedule-create") return;
                        submitFromCard(`请新建一条日程：标题“${activeFlow.draft.title}”，时间“${activeFlow.draft.slotLabel}”，地点“${activeFlow.draft.location}”，参与人“${activeFlow.draft.attendees}”。`, "新建日程卡片", confirmScheduleCreate);
                      }}
                      onScheduleCreateBack={backFromScheduleCreate}
                      onMeetingFormChange={updateMeetingFormDraft}
                      onMeetingFormConfirm={() => {
                        if (activeFlow.type === "meeting-start") {
                          submitFromCard(`请现在发起一场会议：标题“${activeFlow.draft.title}”，参会人“${activeFlow.draft.participants}”，会议方式“${activeFlow.draft.room}”。`, "发起会议卡片", confirmMeetingForm);
                          return;
                        }
                        if (activeFlow.type === "meeting-book") {
                          submitFromCard(`请预约一场会议：标题“${activeFlow.draft.title}”，时间“${activeFlow.draft.slotLabel}”，参会人“${activeFlow.draft.participants}”，会议方式“${activeFlow.draft.room}”。`, "预约会议卡片", confirmMeetingForm);
                        }
                      }}
                      onMeetingFormBack={backFromMeetingForm}
                      onApprovalDraftChange={updateApprovalDraft}
                      onApprovalCreateConfirm={() => {
                        if (activeFlow.type !== "approval-create") return;
                        submitFromCard(`请发起一条审批：标题“${activeFlow.draft.title}”，审批模板“${activeFlow.draft.template}”，审批人“${activeFlow.draft.approvers}”，抄送“${activeFlow.draft.cc}”，金额“${activeFlow.draft.amount}”，说明“${activeFlow.draft.detail}”。`, "发起审批卡片", confirmApprovalCreate);
                      }}
                      onApprovalCreateBack={backFromApprovalCreate}
                      onMailDraftChange={updateMailDraft}
                      onMailCreateConfirm={() => {
                        if (activeFlow.type !== "mail-create") return;
                        submitFromCard(`请新建一封邮件：收件人“${activeFlow.draft.to}”，抄送“${activeFlow.draft.cc}”，主题“${activeFlow.draft.subject}”，内容“${activeFlow.draft.body}”。`, "新建邮件卡片", confirmMailCreate);
                      }}
                      onMailCreateBack={backFromMailCreate}
                      onDriveUploadDraftChange={updateDriveUploadDraft}
                      onDriveUploadConfirm={() => {
                        if (activeFlow.type !== "drive-upload") return;
                        submitFromCard(`请上传一个文件：文件名“${activeFlow.draft.name}”，目录“${activeFlow.draft.directory}”，文件类型“${activeFlow.draft.fileType}”。`, "上传文件卡片", confirmDriveUpload);
                      }}
                      onDriveUploadBack={backFromDriveUpload}
                      onDriveShareDraftChange={updateDriveShareDraft}
                      onDriveShareConfirm={() => {
                        if (activeFlow.type !== "drive-share") return;
                        const item = driveItems.find((entry) => entry.id === activeFlow.id);
                        if (!item) return;
                        submitFromCard(`请共享“${item.name}”这个文件给“${activeFlow.draft.recipients}”，权限“${activeFlow.draft.permission}”。`, "共享文件卡片", confirmDriveShare);
                      }}
                      onDriveShareBack={backFromDriveShare}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={scrollBottomRef} />
            </div>
          </ScrollArea>

          <div className="shrink-0 border-t border-blue-100 bg-white/95 p-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {currentActions.map((item) => (
                <Button key={item} size="sm" variant="secondary" className="rounded-full shadow-sm" onClick={() => handleCommand(item, "悬浮快捷按钮")}>{item}</Button>
              ))}
            </div>
            <div className="flex gap-2">
              <Input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleCommand(input, "对话输入")} placeholder={activeDomain === "general" ? "试试：查询今日日程 / 发起会议" : activeDomain === "todo" ? "试试：待处理 / 发起审批" : activeDomain === "mail" ? "试试：收件箱 / 新建邮件" : activeDomain === "drive" ? "试试：我的文件 / 上传文件" : activeDomain === "docs" ? "试试：全部文档 / 我创建的" : `试试：进入${activeDomainConfig?.label || "当前模块"}`} className="rounded-2xl border-blue-200 bg-blue-50/60 focus-visible:ring-blue-400" />
              <Button className="rounded-2xl bg-blue-600 shadow-[0_10px_24px_rgba(37,99,235,0.25)] hover:bg-blue-700" onClick={() => handleCommand(input, "对话输入")}>发送</Button>
            </div>
          </div>
        </Card>

        <div className="hidden xl:block" />

        <div className="hidden h-full min-h-0 rounded-[32px] border border-slate-800/80 bg-slate-950 p-3 shadow-[0_24px_80px_rgba(2,6,23,0.34)] xl:flex xl:flex-col">
          <Card className="flex h-full min-h-0 flex-col overflow-hidden rounded-[28px] border border-slate-700/80 bg-slate-900/96 shadow-[0_18px_44px_rgba(2,6,23,0.45)]">
            <CardHeader className="shrink-0 border-b border-slate-700 bg-gradient-to-r from-slate-900 to-slate-800">
              <CardTitle className="text-base text-slate-100">演示辅助看板</CardTitle>
              <CardDescription className="text-slate-400">这是面向设计和演示的系统上下文面板，不属于用户聊天主窗口。</CardDescription>
            </CardHeader>
            <ScrollArea className="min-h-0 flex-1 p-4">
              <div className="space-y-4">
                <PipelineStrip activeStage={activeStage} />
                <Card className="rounded-2xl border-slate-200 shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">上下文总线</CardTitle>
                    <CardDescription>保留核心链路语义，便于辅助观察，不直接给用户展示。</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <div>
                      <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">用户意图</div>
                      <div className="rounded-xl bg-slate-50 p-3 text-slate-700">{contextBus.originalIntent}</div>
                    </div>
                    <div>
                      <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">意图确认</div>
                      <div className="rounded-xl bg-slate-50 p-3 text-slate-700">{contextBus.parsedIntent}</div>
                    </div>
                    <div>
                      <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">指令</div>
                      <div className="rounded-xl bg-slate-50 p-3 font-mono text-xs text-slate-700 break-all">{contextBus.toolPacket?.command || lastCommand}</div>
                    </div>
                    <div>
                      <div className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500">系统回显</div>
                      <div className="rounded-xl bg-slate-50 p-3 text-slate-700">{contextBus.systemResult}</div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="rounded-2xl border-slate-200 shadow-sm">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">工具日志</CardTitle>
                    <CardDescription>按对话发生顺序记录执行或模拟的命令步骤。</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    {toolLog.map((log) => (
                      <div key={log.id} className="rounded-xl border bg-slate-50 p-3">
                        <div className="font-medium text-slate-900">{log.label}</div>
                        <div className="mt-1 break-all font-mono text-xs text-slate-600">{log.detail}</div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </Card>
        </div>
      </div>
    </div>
  );
}

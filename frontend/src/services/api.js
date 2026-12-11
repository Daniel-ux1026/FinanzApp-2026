import axios from 'axios';

export const CARDS_CATALOG = [
  {
    id: 'BCP',
    name: 'Tarjeta BCP / iO',
    issuer: 'Banco de Crédito del Perú',
    type: 'Crédito / Cashback',
    gradient: 'from-blue-700 via-indigo-700 to-orange-500',
    badgeBg: 'bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-500/30',
    defaultCierre: 20,
    defaultPago: 10,
    defaultCashback: 1.0,
    icon: '💳',
  },
  {
    id: 'BBVA',
    name: 'Tarjeta BBVA Puntos',
    issuer: 'BBVA Perú',
    type: 'Crédito / Puntos Vida',
    gradient: 'from-sky-700 via-blue-800 to-cyan-500',
    badgeBg: 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30',
    defaultCierre: 18,
    defaultPago: 5,
    defaultCashback: 1.2,
    icon: '🏦',
  },
  {
    id: 'INTERBANK',
    name: 'Interbank Benefit',
    issuer: 'Interbank Perú',
    type: 'Crédito / Millas Benefit',
    gradient: 'from-emerald-600 via-teal-700 to-blue-700',
    badgeBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30',
    defaultCierre: 25,
    defaultPago: 15,
    defaultCashback: 1.5,
    icon: '💎',
  },
  {
    id: 'YAPE',
    name: 'Billetera Yape',
    issuer: 'Yape BCP Perú',
    type: 'Billetera Digital / QR',
    gradient: 'from-purple-700 via-fuchsia-700 to-teal-400',
    badgeBg: 'bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/30',
    defaultCierre: 28,
    defaultPago: 1,
    defaultCashback: 0.5,
    icon: '📱',
  },
  {
    id: 'SIP',
    name: 'Tarjeta SIP',
    issuer: 'Red SIP Financiera',
    type: 'Tarjeta Inteligente / Pagos',
    gradient: 'from-amber-600 via-orange-600 to-rose-600',
    badgeBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
    defaultCierre: 22,
    defaultPago: 8,
    defaultCashback: 1.0,
    icon: '⚡',
  },
  {
    id: 'PLIN',
    name: 'Billetera Plin',
    issuer: 'BBVA • Interbank • Scotiabank',
    type: 'Billetera Digital Interoperable',
    gradient: 'from-cyan-600 via-teal-600 to-indigo-700',
    badgeBg: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border-cyan-500/30',
    defaultCierre: 28,
    defaultPago: 1,
    defaultCashback: 0.5,
    icon: '🚀',
  },
];

export const getCardMeta = (entidad = 'BCP') => {
  return (
    CARDS_CATALOG.find((c) => c.id.toUpperCase() === String(entidad).toUpperCase()) ||
    CARDS_CATALOG[0]
  );
};

const isFileProtocol =
  typeof window !== 'undefined' && window.location.protocol === 'file:';

const api = axios.create({
  baseURL: isFileProtocol ? 'http://localhost:8080/api' : '/api',
  timeout: isFileProtocol ? 1800 : 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ============================================================================
// OFFLINE-FIRST STORAGE ENGINE (PWA Support)
// ============================================================================
const STORAGE_KEYS = {
  USERS: 'finanzapp_pwa_users_v2',
  EXPENSES: 'finanzapp_pwa_expenses_v2',
  SESSION: 'finanzapp_pwa_session_v2',
};

const getDefaultUsers = () => [
  {
    id: 1,
    nombre: 'Usuario Principal',
    email: 'usuario@financeapp.com',
    password: '123456',
    telefono: '999888777',
    rol: 'USER',
    activo: true,
    ingresoSemanal: 200.0,
    montoAhorroSemanal: 40.0,
    tarjetaPreferida: 'BCP',
    creadoEn: '2026-09-28T10:00:00',
    porcNecesidades: 50,
    porcDeseos: 30,
    porcAhorro: 20,
    montoAhorroFijo: 40.0,
    entidadTarjeta: 'BCP',
    nombreTarjeta: 'Tarjeta BCP / iO',
    diaCierre: 20,
    diaPago: 10,
    lineaUtilizada: 0.0,
    limiteCredito: 1500.0,
    porcentajeCashback: 1.0,
    cashbackAcumulado: 0.0,
  },
  {
    id: 2,
    nombre: 'Administrador General',
    email: 'admin@financeapp.com',
    password: 'admin123',
    telefono: '999000111',
    rol: 'ADMIN',
    activo: true,
    ingresoSemanal: 500.0,
    montoAhorroSemanal: 150.0,
    tarjetaPreferida: 'INTERBANK',
    creadoEn: '2026-09-28T10:00:00',
    porcNecesidades: 50,
    porcDeseos: 20,
    porcAhorro: 30,
    montoAhorroFijo: 150.0,
    entidadTarjeta: 'INTERBANK',
    nombreTarjeta: 'Interbank Benefit',
    diaCierre: 25,
    diaPago: 15,
    lineaUtilizada: 0.0,
    limiteCredito: 3000.0,
    porcentajeCashback: 1.5,
    cashbackAcumulado: 0.0,
  },
];

const getLocalUsers = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!raw) {
      const defaults = getDefaultUsers();
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaults));
      return defaults;
    }
    return JSON.parse(raw);
  } catch {
    return getDefaultUsers();
  }
};

const saveLocalUsers = (users) => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

const getLocalExpenses = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.EXPENSES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveLocalExpenses = (expenses) => {
  localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
};

const syncUserToLocal = (perfil) => {
  if (!perfil || !perfil.id) return;
  const users = getLocalUsers();
  const idx = users.findIndex((u) => Number(u.id) === Number(perfil.id) || u.email === perfil.email);
  if (idx >= 0) {
    users[idx] = { ...users[idx], ...perfil };
  } else {
    users.push({ password: '123456', ...perfil });
  }
  saveLocalUsers(users);
};

const computeLocalDashboard = (usuarioId) => {
  const users = getLocalUsers();
  const user = users.find((u) => Number(u.id) === Number(usuarioId)) || users[0];
  const expenses = getLocalExpenses().filter((g) => Number(g.usuarioId) === Number(user.id));

  const today = new Date();
  const day = today.getDay();
  const diffToMonday = today.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(today);
  monday.setDate(diffToMonday);
  monday.setHours(0, 0, 0, 0);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);

  const inicioSemana = monday.toISOString().split('T')[0];
  const finSemana = sunday.toISOString().split('T')[0];

  const ingresoSemanal = Number(user.ingresoSemanal ?? 200);
  const pNec = Number(user.porcNecesidades ?? 50);
  const pDes = Number(user.porcDeseos ?? 30);
  const pAho = Number(user.porcAhorro ?? 20);
  const montoAhorroFijo = Number(user.montoAhorroFijo ?? user.montoAhorroSemanal ?? 0);

  let presupuestoAhorro = 0;
  let presupuestoNecesidades = 0;
  let presupuestoDeseos = 0;

  if (montoAhorroFijo > 0) {
    presupuestoAhorro = montoAhorroFijo;
    const restante = Math.max(0, ingresoSemanal - presupuestoAhorro);
    const sumND = pNec + pDes;
    if (sumND > 0) {
      presupuestoNecesidades = Number(((restante * pNec) / sumND).toFixed(2));
      presupuestoDeseos = Number((restante - presupuestoNecesidades).toFixed(2));
    } else {
      presupuestoNecesidades = Number((restante * 0.625).toFixed(2));
      presupuestoDeseos = Number((restante - presupuestoNecesidades).toFixed(2));
    }
  } else {
    presupuestoNecesidades = Number(((ingresoSemanal * pNec) / 100).toFixed(2));
    presupuestoDeseos = Number(((ingresoSemanal * pDes) / 100).toFixed(2));
    presupuestoAhorro = Number(((ingresoSemanal * pAho) / 100).toFixed(2));
  }

  let gastoNecesidades = 0;
  let gastoDeseos = 0;
  let gastoAhorro = 0;

  expenses.forEach((g) => {
    if (g.fechaGasto >= inicioSemana && g.fechaGasto <= finSemana) {
      const m = Number(g.monto || 0);
      if (g.categoria === 'Necesidades') gastoNecesidades += m;
      else if (g.categoria === 'Deseos') gastoDeseos += m;
      else if (g.categoria === 'Ahorro') gastoAhorro += m;
    }
  });

  return {
    ingresoSemanal,
    montoAhorroPersonalizado: presupuestoAhorro,
    porcNecesidades: pNec,
    porcDeseos: pDes,
    porcAhorro: pAho,
    presupuestoNecesidades,
    presupuestoDeseos,
    presupuestoAhorro,
    gastoNecesidades,
    gastoDeseos,
    gastoAhorro,
    disponibleNecesidades: presupuestoNecesidades - gastoNecesidades,
    disponibleDeseos: presupuestoDeseos - gastoDeseos,
    disponibleAhorro: presupuestoAhorro - gastoAhorro,
    inicioSemana,
    finSemana,
  };
};

const computeLocalTarjeta = (usuarioId) => {
  const users = getLocalUsers();
  const user = users.find((u) => Number(u.id) === Number(usuarioId)) || users[0];
  const diaCorte = Number(user.diaCierre || 20);
  const diaPago = Number(user.diaPago || 10);

  const calcDaysUntil = (targetDay) => {
    const now = new Date();
    let target = new Date(now.getFullYear(), now.getMonth(), targetDay);
    if (now > target) {
      target = new Date(now.getFullYear(), now.getMonth() + 1, targetDay);
    }
    return Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
  };

  const entidad = user.entidadTarjeta || user.tarjetaPreferida || 'BCP';
  const meta = getCardMeta(entidad);

  return {
    entidad,
    nombreTarjeta: user.nombreTarjeta || meta.name,
    lineaUtilizada: Number(user.lineaUtilizada || 0),
    limiteCredito: Number(user.limiteCredito || 1500),
    porcentajeCashback: Number(user.porcentajeCashback || meta.defaultCashback || 1.0),
    cashbackAcumulado: Number(user.cashbackAcumulado || 0),
    diasParaCierre: calcDaysUntil(diaCorte),
    diasParaPago: calcDaysUntil(diaPago),
    diaCorte,
    diaPago,
  };
};

// ============================================================================
// AUTH & SESSION API
// ============================================================================
export const getSavedSession = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SESSION);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveSession = (userProfile) => {
  if (!userProfile) {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  } else {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(userProfile));
    syncUserToLocal(userProfile);
  }
};

export const loginUser = async (email, password) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    saveSession(response.data);
    return response.data;
  } catch (err) {
    if (err.response && err.response.data && err.response.data.error) {
      throw new Error(err.response.data.error);
    }
    // Offline fallback
    const users = getLocalUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );
    if (!found) {
      throw new Error('Credenciales inválidas. Verifica tu correo.');
    }
    if (found.activo === false) {
      throw new Error('Tu cuenta está desactivada por el administrador.');
    }
    if (found.password && found.password !== password) {
      throw new Error('Contraseña incorrecta.');
    }
    saveSession(found);
    return found;
  }
};

export const registerUser = async (payload) => {
  try {
    const response = await api.post('/auth/register', payload);
    saveSession(response.data);
    return response.data;
  } catch (err) {
    if (err.response && err.response.data && err.response.data.error) {
      throw new Error(err.response.data.error);
    }
    // Offline fallback
    const users = getLocalUsers();
    if (users.some((u) => u.email.toLowerCase() === payload.email.trim().toLowerCase())) {
      throw new Error('El correo electrónico ya está registrado.');
    }
    const ingreso = Number(payload.ingresoSemanal || 200);
    const ahorro = Number(payload.montoAhorroSemanal ?? ingreso * 0.2);
    const porcAhorro = ingreso > 0 ? Math.min(90, Math.round((ahorro / ingreso) * 100)) : 20;
    const rest = 100 - porcAhorro;
    const porcNecesidades = Math.round(rest * 0.625);
    const porcDeseos = rest - porcNecesidades;
    const entidad = payload.tarjetaPreferida || 'BCP';
    const meta = getCardMeta(entidad);

    const newUser = {
      id: Date.now(),
      nombre: payload.nombre.trim(),
      email: payload.email.trim().toLowerCase(),
      password: payload.password || '123456',
      telefono: payload.telefono || '',
      rol: 'USER',
      activo: true,
      ingresoSemanal: ingreso,
      montoAhorroSemanal: ahorro,
      tarjetaPreferida: entidad,
      creadoEn: new Date().toISOString(),
      porcNecesidades,
      porcDeseos,
      porcAhorro,
      montoAhorroFijo: ahorro,
      entidadTarjeta: entidad,
      nombreTarjeta: meta.name,
      diaCierre: meta.defaultCierre,
      diaPago: meta.defaultPago,
      lineaUtilizada: 0,
      limiteCredito: 1500,
      porcentajeCashback: meta.defaultCashback,
      cashbackAcumulado: 0,
    };
    users.push(newUser);
    saveLocalUsers(users);
    saveSession(newUser);
    return newUser;
  }
};

export const fetchUsuarioPerfil = async (usuarioId = 1) => {
  try {
    const response = await api.get(`/usuarios/${usuarioId}`);
    syncUserToLocal(response.data);
    return response.data;
  } catch {
    const users = getLocalUsers();
    return users.find((u) => Number(u.id) === Number(usuarioId)) || users[0];
  }
};

export const actualizarUsuarioPerfil = async (usuarioId, dto) => {
  try {
    const response = await api.put(`/usuarios/${usuarioId}`, dto);
    syncUserToLocal(response.data);
    const current = getSavedSession();
    if (current && Number(current.id) === Number(usuarioId)) {
      saveSession(response.data);
    }
    return response.data;
  } catch (err) {
    if (err.response && err.response.data && err.response.data.error) {
      throw new Error(err.response.data.error);
    }
    // Offline fallback
    const users = getLocalUsers();
    const idx = users.findIndex((u) => Number(u.id) === Number(usuarioId));
    if (idx === -1) throw new Error('Usuario no encontrado');

    if (dto.nuevaPassword) {
      if (dto.passwordActual && users[idx].password && users[idx].password !== dto.passwordActual) {
        throw new Error('La contraseña actual ingresada no es correcta.');
      }
      users[idx].password = dto.nuevaPassword;
    }

    const updated = {
      ...users[idx],
      ...dto,
      entidadTarjeta: dto.entidadTarjeta || dto.tarjetaPreferida || users[idx].entidadTarjeta,
    };
    users[idx] = updated;
    saveLocalUsers(users);
    const current = getSavedSession();
    if (current && Number(current.id) === Number(usuarioId)) {
      saveSession(updated);
    }
    return updated;
  }
};

// ============================================================================
// DASHBOARD, GASTOS & TARJETA API
// ============================================================================
export const fetchDashboard = async (usuarioId = 1) => {
  try {
    const response = await api.get(`/dashboard/${usuarioId}`);
    return response.data;
  } catch {
    return computeLocalDashboard(usuarioId);
  }
};

export const registrarGasto = async (usuarioId = 1, gastoData) => {
  try {
    const response = await api.post(`/gastos/${usuarioId}`, gastoData);
    // Also mirror in local storage for offline continuity
    const list = getLocalExpenses();
    list.push({ ...response.data, usuarioId });
    saveLocalExpenses(list);
    return response.data;
  } catch {
    const list = getLocalExpenses();
    const newGasto = {
      id: Date.now(),
      usuarioId,
      descripcion: gastoData.descripcion,
      monto: Number(gastoData.monto),
      categoria: gastoData.categoria,
      fechaGasto: gastoData.fechaGasto || new Date().toISOString().split('T')[0],
      esTarjetaCredito: Boolean(gastoData.esTarjetaCredito),
      metodoPago: gastoData.metodoPago || (gastoData.esTarjetaCredito ? 'BCP' : 'EFECTIVO'),
    };
    list.push(newGasto);
    saveLocalExpenses(list);

    if (gastoData.esTarjetaCredito) {
      const users = getLocalUsers();
      const idx = users.findIndex((u) => Number(u.id) === Number(usuarioId));
      if (idx >= 0) {
        const monto = Number(gastoData.monto);
        const porc = Number(users[idx].porcentajeCashback || 1);
        users[idx].lineaUtilizada = Number(users[idx].lineaUtilizada || 0) + monto;
        users[idx].cashbackAcumulado =
          Number(users[idx].cashbackAcumulado || 0) + (monto * porc) / 100;
        saveLocalUsers(users);
      }
    }
    return newGasto;
  }
};

export const eliminarGasto = async (gastoId, usuarioId = 1) => {
  try {
    await api.delete(`/gastos/item/${gastoId}`);
  } catch {
    // Offline delete
  }
  const list = getLocalExpenses().filter((g) => Number(g.id) !== Number(gastoId));
  saveLocalExpenses(list);
  return { ok: true };
};

export const fetchGastosSemana = async (usuarioId = 1) => {
  try {
    const response = await api.get(`/gastos/${usuarioId}/semana`);
    return response.data;
  } catch {
    const all = getLocalExpenses().filter((g) => Number(g.usuarioId) === Number(usuarioId));
    return all;
  }
};

export const fetchTodosGastos = async (usuarioId = 1) => {
  try {
    const response = await api.get(`/gastos/${usuarioId}`);
    // Sync to local cache
    const others = getLocalExpenses().filter((g) => Number(g.usuarioId) !== Number(usuarioId));
    const current = (response.data || []).map((g) => ({ ...g, usuarioId }));
    saveLocalExpenses([...others, ...current]);
    return response.data;
  } catch {
    return getLocalExpenses().filter((g) => Number(g.usuarioId) === Number(usuarioId));
  }
};

export const fetchTarjetaIo = async (usuarioId = 1) => {
  try {
    const response = await api.get(`/tarjeta/${usuarioId}`);
    return response.data;
  } catch {
    return computeLocalTarjeta(usuarioId);
  }
};

export const actualizarTarjeta = async (usuarioId = 1, tarjetaData) => {
  try {
    const response = await api.put(`/tarjeta/${usuarioId}`, tarjetaData);
    return response.data;
  } catch {
    const users = getLocalUsers();
    const idx = users.findIndex((u) => Number(u.id) === Number(usuarioId));
    if (idx >= 0) {
      users[idx] = {
        ...users[idx],
        entidadTarjeta: tarjetaData.entidad || users[idx].entidadTarjeta,
        tarjetaPreferida: tarjetaData.entidad || users[idx].tarjetaPreferida,
        nombreTarjeta: tarjetaData.nombreTarjeta || users[idx].nombreTarjeta,
        diaCierre: tarjetaData.diaCorte ?? users[idx].diaCierre,
        diaPago: tarjetaData.diaPago ?? users[idx].diaPago,
        lineaUtilizada: tarjetaData.lineaUtilizada ?? users[idx].lineaUtilizada,
        limiteCredito: tarjetaData.limiteCredito ?? users[idx].limiteCredito,
        porcentajeCashback: tarjetaData.porcentajeCashback ?? users[idx].porcentajeCashback,
        cashbackAcumulado: tarjetaData.cashbackAcumulado ?? users[idx].cashbackAcumulado,
      };
      saveLocalUsers(users);
    }
    return computeLocalTarjeta(usuarioId);
  }
};

export const pagarTarjeta = async (usuarioId = 1) => {
  try {
    const response = await api.post(`/tarjeta/${usuarioId}/pagar`);
    return response.data;
  } catch {
    const users = getLocalUsers();
    const idx = users.findIndex((u) => Number(u.id) === Number(usuarioId));
    if (idx >= 0) {
      users[idx].lineaUtilizada = 0;
      saveLocalUsers(users);
    }
    return computeLocalTarjeta(usuarioId);
  }
};

// ============================================================================
// ADMIN API
// ============================================================================
export const fetchAdminUsuarios = async () => {
  try {
    const response = await api.get('/admin/usuarios');
    response.data.forEach(syncUserToLocal);
    return response.data;
  } catch {
    const users = getLocalUsers();
    const expenses = getLocalExpenses();
    return users.map((u) => {
      const userExp = expenses.filter((g) => Number(g.usuarioId) === Number(u.id));
      const totalMonto = userExp.reduce((acc, g) => acc + Number(g.monto || 0), 0);
      return {
        ...u,
        totalGastosCount: userExp.length,
        totalGastosMonto: totalMonto,
      };
    });
  }
};

export const crearUsuarioAdmin = async (payload) => {
  try {
    const response = await api.post('/admin/usuarios', payload);
    syncUserToLocal(response.data);
    return response.data;
  } catch (err) {
    if (err.response && err.response.data && err.response.data.error) {
      throw new Error(err.response.data.error);
    }
    return registerUser(payload);
  }
};

export const editarUsuarioAdmin = async (id, payload) => {
  return actualizarUsuarioPerfil(id, payload);
};

export const eliminarUsuarioAdmin = async (id) => {
  try {
    await api.delete(`/admin/usuarios/${id}`);
  } catch {
    // Offline fallback
  }
  const users = getLocalUsers().filter((u) => Number(u.id) !== Number(id));
  saveLocalUsers(users);
  return { ok: true };
};

// ============================================================================
// CHATBOT API (With Smart Offline / Quota Fallback)
// ============================================================================
const buildSmartAdvisorReply = (message, userProfile) => {
  const q = message.toLowerCase();
  const ingreso = Number(userProfile?.ingresoSemanal || 200).toFixed(2);
  const ahorro = Number(userProfile?.montoAhorroSemanal || 40).toFixed(2);
  const tarjeta = userProfile?.tarjetaPreferida || 'BCP';

  if (q.includes('ahorr') || q.includes('meta') || q.includes('guardar')) {
    return `💡 ¡Excelente enfoque! Actualmente tu ingreso semanal configurado es de **S/ ${ingreso}** y tu meta de ahorro semanal es de **S/ ${ahorro}** (S/ ${(Number(ahorro) * 4).toFixed(2)} al mes).\n\nRecuerda que puedes modificar tu monto de ahorro a cualquier cifra que desees desde el **Dashboard** o en **Mi Cuenta**. Te sugiero separar ese monto apenas recibas tu ingreso semanal.`;
  }
  if (q.includes('tarjeta') || q.includes('bcp') || q.includes('bbva') || q.includes('interbank') || q.includes('yape') || q.includes('plin') || q.includes('sip') || q.includes('cierre') || q.includes('pago')) {
    return `💳 Actualmente tienes seleccionada **${tarjeta}** como tu medio principal (Cierre día ${userProfile?.diaCierre || 20}, Pago día ${userProfile?.diaPago || 10}).\n\nConsejo clave: Usa tu tarjeta o billetera solo dentro de tu presupuesto semanal disponible y págalo antes del día ${userProfile?.diaPago || 10} para aprovechar el cashback sin pagar intereses.`;
  }
  return `👋 ¡Hola ${userProfile?.nombre || ''}! Según tu perfil financiero:\n• **Ingreso Semanal:** S/ ${ingreso}\n• **Meta de Ahorro Semanal:** S/ ${ahorro}\n• **Medio Preferido:** ${tarjeta}\n\nPara mantener tus finanzas saludables esta semana, registra cada gasto en su categoría (Necesidades, Deseos o Ahorro) y prioriza separar primero tus **S/ ${ahorro}** de ahorro. ¿Quieres que calculemos un plan para una meta específica?`;
};

export const sendChatMessage = async (message, userProfile = null) => {
  try {
    const response = await api.post('/chat', {
      message,
      nombreUsuario: userProfile?.nombre,
      ingresoSemanal: userProfile?.ingresoSemanal,
      montoAhorroSemanal: userProfile?.montoAhorroSemanal,
      tarjetaPreferida: userProfile?.entidadTarjeta || userProfile?.tarjetaPreferida,
      diaCierre: userProfile?.diaCierre,
      diaPago: userProfile?.diaPago,
    });
    const text = response.data?.response || response.data;
    if (
      typeof text === 'string' &&
      (text.includes('Error 429') || text.includes('Error 503') || text.includes('error de conexión'))
    ) {
      return {
        response: `${text}\n\n---\n🤖 **Asesor Local Inteligente (Modo Respaldo PWA):**\n${buildSmartAdvisorReply(message, userProfile)}`,
      };
    }
    return response.data;
  } catch {
    return {
      response: buildSmartAdvisorReply(message, userProfile),
    };
  }
};

// ============================================================================
// PORTABLE DATA BACKUP & CSV EXPORT UTILITIES
// ============================================================================
export const exportBackupJSON = () => {
  const payload = {
    app: 'FinanzApp 2026',
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    users: getLocalUsers(),
    expenses: getLocalExpenses(),
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `FinanzApp-Respaldo-${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const importBackupJSON = (rawJsonText) => {
  const parsed = JSON.parse(rawJsonText);
  if (!parsed || !Array.isArray(parsed.users) || !Array.isArray(parsed.expenses)) {
    throw new Error('El archivo de respaldo no tiene un formato válido de FinanzApp.');
  }
  saveLocalUsers(parsed.users);
  saveLocalExpenses(parsed.expenses);
  return {
    usersCount: parsed.users.length,
    expensesCount: parsed.expenses.length,
  };
};

export const exportExpensesCSV = (expenses = [], userName = 'Usuario') => {
  const headers = ['Fecha', 'Descripcion', 'Categoria', 'Metodo_Pago', 'Monto_PEN'];
  const rows = expenses.map((g) => [
    g.fechaGasto || '',
    `"${String(g.descripcion || '').replace(/"/g, '""')}"`,
    g.categoria || '',
    g.metodoPago || (g.esTarjetaCredito ? 'BCP' : 'EFECTIVO'),
    Number(g.monto || 0).toFixed(2),
  ]);
  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `FinanzApp-Gastos-${userName.replace(/\s+/g, '_')}-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

export default api;

import * as React from "react";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Settings from "@mui/icons-material/Settings";
import Logout from "@mui/icons-material/Logout";

export default function AccountMenu() {
  
  const [anchorEl, setAnchorEl] = React.useState(null);

 
  const open = Boolean(anchorEl);

 
  const navigate = useNavigate();

 
  const handleClick = (event) => setAnchorEl(event.currentTarget);


  const handleClose = () => setAnchorEl(null);

 
  const handleLogout = () => {
  
    localStorage.removeItem("currentUser");

    // после выхода отправляем пользователя на страницу входа
    navigate("/");

    // закрываем меню
    handleClose();
  };

  // функция перехода на страницу профиля
  const goProfile = () => {
    // переходим на страницу /profile
    navigate("/profile");

    // закрываем меню после перехода
    handleClose();
  };

  // функция перехода на страницу "My account"
  const goMyAccount = () => {
    // переход на страницу /myaccount
    navigate("/myaccount");

    // закрываем меню
    handleClose();
  };

  // функция перехода на страницу настроек
  const goSettings = () => {
    // переход на страницу /settings
    navigate("/settings");

    // закрываем меню
    handleClose();
  };

  // ================================
  // RETURN — что отображается
  // ================================
  return (
    <>
      {/* контейнер для аватара */}
      <Box sx={{ display: "flex", alignItems: "center", textAlign: "center" }}>
        {/* Tooltip показывает подсказку при наведении */}
        <Tooltip title="Account settings">
          {/* кнопка с аватаром */}
          {/* при клике вызывается handleClick */}
          <IconButton onClick={handleClick} size="small" sx={{ ml: 2 }}>
            {/* аватар пользователя */}
            {/* пока просто буква M */}
            <Avatar sx={{ width: 32, height: 32 }}>M</Avatar>
          </IconButton>
        </Tooltip>
      </Box>

      {/* выпадающее меню аккаунта */}
      <Menu
        anchorEl={anchorEl}
        // элемент к которому привязано меню

        id="account-menu"
        open={open}
        // если true — меню открыто

        onClose={handleClose}
        // закрытие при клике вне меню

        transformOrigin={{ horizontal: "right", vertical: "top" }}
        // точка трансформации меню

        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        // точка привязки к кнопке
      >
        {/* пункт меню Profile */}
        <MenuItem onClick={goProfile}>
          <Avatar />
          Profile
        </MenuItem>

        {/* пункт меню My account */}
        <MenuItem onClick={goMyAccount}>
          <Avatar />
          My account
        </MenuItem>

        {/* разделительная линия */}
        <Divider />

        {/* пункт меню Settings */}
        <MenuItem onClick={goSettings}>
          <ListItemIcon>
            <Settings fontSize="small" />
          </ListItemIcon>
          Settings
        </MenuItem>

        {/* пункт меню Logout */}
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>
    </>
  );
}

/*
КАК РАБОТАЕТ ЭТОТ КОМПОНЕНТ:

1. Пользователь нажимает на аватар
2. вызывается handleClick
3. anchorEl получает элемент кнопки
4. Menu открывается

Когда пользователь выбирает пункт меню:

Profile → goProfile → navigate("/profile")
My account → goMyAccount → navigate("/myaccount")
Settings → goSettings → navigate("/settings")
Logout → handleLogout → удаляет пользователя и отправляет на "/"

После любого действия меню закрывается через handleClose()
*/

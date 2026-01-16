import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  Modal,
  StyleSheet,
  Dimensions,
  Linking,
  BackHandler,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  useMutateDeleteUser,
  useMutatelogout,
} from '../../../services/apis/auth/hooks';
import {
  BaseScreens,
  BaseStackNavigationProp,
} from '../../../navigation/BaseStack';
import { useFetchLoggedInUser } from '../../../services/apis/auth/hooks';
import UserIcon from '../../../assets/icons/UserIcon';
import HelpIcon from '../../../assets/icons/HelpIcon';
import MailIcon from '../../../assets/icons/MailIcon';
import LogoutIcon from '../../../assets/icons/LogoutIcon';
import FAQIcon from '../../../assets/icons/FAQIcon';
import DeviceInfo from 'react-native-device-info';
import ShareIcon from '../../../assets/icons/ShareIcon';
import { shareApp } from '../../../utils/shareApp';
import DeleteIcon from '../../../assets/icons/DeleteIcon';
import {
  AuthScreens,
  AuthStackNavigationProp,
} from '../../../navigation/AuthStack';
import { MenuItem } from './Components/MenuItem';
import { useTheme } from '../../../theme/ThemeProvider';
import { ms, mvs } from 'react-native-size-matters';
import { Avatar } from '../../../components/common/Avatar/Avatar';
import { CustomText } from '../../../components/common/Text/CustomText';
import { Button } from '../../../components/common/Button/Button';
import InfoIcon from '../../../assets/icons/InfoIcon';
import {
  MetroScreens,
  MetroStackNavigationProp,
} from '../../../navigation/metro/MetroStack';
import { useCommonPayU } from '../../../hooks/useCommonPayU';
import axios from 'axios';
import Toast from 'react-native-toast-message';
import UpiManagementIcon from '../../../assets/icons/ManageUpi';
import { SafeAreaView } from 'react-native-safe-area-context';

type MenuItemType = {
  title: string;
  icon: React.ReactNode;
  onPress: () => void;
  description?: string;
  showChevron?: boolean;
};
const API_BASE_URL =
  'https://ondc-preprod.sequelstring.com/payment-service-payu/api/v1';
const ProfileScreen = () => {
  const { theme } = useTheme();
  const { navigate, reset } = useNavigation<
    MetroStackNavigationProp & BaseStackNavigationProp
  >();
  const { data: userData } = useFetchLoggedInUser();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [appVersion, setAppVersion] = useState<string>('');

  const { mutateAsync: logout, isPending: logoutLoading } = useMutatelogout(
    data => {
      if (data.status === 'success') {
        reset({
          index: 0,
          routes: [{ name: BaseScreens.UnAuthStack }],
        });
      }
    },
  );
  const { openUpiManagement } =
    useCommonPayU(API_BASE_URL);

  const handleUpiManagement = async (
    email: string,
    phone: string | undefined,
  ) => {
    try {
      console.log(phone, email);
      const response = await axios.post(
        `${API_BASE_URL}/payment/payu/create/config`,
        {
          phone,
          email,
        },
      );
      console.log(
        'response.data.data.initConfig',
        response.data.data.initConfig,
      );
      openUpiManagement(response.data.data.initConfig, true, {
        onFailure: async res => {
          console.log('fail --> ', res);
          Toast.show({
            text1: `Ops there was an error opening Manage UPI, please try again later`,
            type: 'error',
          });
        },
        onSuccess: async res => {
          console.log('success --> ', res);
          Toast.show({
            text1: 'Sucess',
            type: 'success',
          });
        },
        onCancel: async res => {
          console.log('Cancel --> ', res);
          Toast.show({
            text1: `The ${res} was cancelled`,
            type: 'success',
          });
        },
      });
    } catch (error) {
      console.error('Failed to open UPI management', error);
    }
  };

  useEffect(() => {
    setAppVersion(DeviceInfo.getVersion() || 'NA');
  }, []);


  const contactEmail = 'support@oneticket.co.in';

  const buttonList: MenuItemType[] = [
    {
      title: 'My Account',
      icon: <UserIcon size={24} color={theme.colors.primary[500]} />,
      onPress: () => navigate(MetroScreens.MyAccount),
      description: 'Manage your personal information',
    },
    {
      title: 'Manage UPI',
      icon: <UpiManagementIcon size={24} color={theme.colors.primary[500]} />,
      onPress: () =>
        handleUpiManagement(
          userData?.user.username || 'support@oneticket.co.in',
          userData?.user.moNumber.toString(),
        ),
      showChevron: false,
      description: 'Manage your UPI',
    },
    {
      title: 'FAQ',
      icon: <FAQIcon size={24} color={theme.colors.primary[500]} />,
      onPress: () => navigate(MetroScreens.FaqScreen),
      description: 'Frequently asked questions',
    },
    {
      title: 'Support',
      icon: <HelpIcon size={24} color={theme.colors.primary[500]} />,
      onPress: () => navigate(MetroScreens.Issues),
      description: 'Get help with issues',
    },
    {
      title: 'Contact Us',
      icon: <MailIcon size={24} color={theme.colors.primary[500]} />,
      onPress: () => Linking.openURL(`mailto:${contactEmail}`),
      description: `Email us at ${contactEmail}`,
    },
    {
      title: 'Terms & Conditions',
      icon: <InfoIcon size={24} color={theme.colors.primary[500]} />, // you can use another icon if you want
      onPress: () =>
        Linking.openURL('https://www.sequelstring.com/termsofservice'),
      description: 'Details on booking, cancellation, and refund policies',
    },
    {
      title: 'Share App',
      icon: <ShareIcon size={24} color={theme.colors.primary[500]} />,
      onPress: () => shareApp(),
      description: `Share this app with you friends and family!`,
    },
    {
      title: 'Delete My Account',
      icon: <DeleteIcon size={24} color={theme.colors.error[500]} />,
      onPress: () => setShowDeleteModal(true),
      showChevron: false,
    },
    {
      title: 'Logout',
      icon: <LogoutIcon size={24} color={theme.colors.primary[500]} />,
      onPress: () => logout(),
      showChevron: false,
    },
  ];

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    // edges={['top', 'left']}
    >
      {/* Profile Header */}
      <View
        style={[styles.header, { backgroundColor: theme.colors.primary[500] }]}
      >
        <View style={styles.profileContainer}>
          <Avatar
            size={mvs(80)}
            // source={userData?.user?.name?.charAt(0) || 'U'}
            initials={userData?.user?.name?.charAt(0) || 'U'}
            backgroundColor={theme.colors.primary[400]}
            borderWidth={3}
            borderColor={theme.colors.primary[300]}
            textColor={theme.colors.textOnPrimary}
          />
          <CustomText
            variant="heading2"
            style={{ marginTop: mvs(16), color: theme.colors.textOnPrimary }}
          >
            {userData?.user?.name || 'User'}
          </CustomText>

          <CustomText
            variant="body1"
            style={{ color: theme.colors.primary[100] }}
          >
            {userData?.user?.moNumber || ''}
          </CustomText>
        </View>
      </View>

      {/* Menu Card */}
      <View
        style={[styles.menuCard, { backgroundColor: theme.colors.background }]}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {buttonList.map((item, index) => (
            <MenuItem
              key={index}
              title={item.title}
              icon={item.icon}
              onPress={item.onPress}
              description={item.description}
              showChevron={item.showChevron !== false}
              isLast={index === buttonList.length - 1}
            />
          ))}

          {/* App Version */}
          <View style={styles.versionContainer}>
            <CustomText
              variant="caption"
              style={{ color: theme.colors.textSecondary }}
            >
              App Version {appVersion}
            </CustomText>
          </View>
        </ScrollView>
      </View>

      <DeleteMyAccountModal
        showDeleteModal={showDeleteModal}
        setShowDeleteModal={setShowDeleteModal}
      />
    </View>
  );
};

type DeleteMyAccountModalProps = {
  showDeleteModal: boolean;
  setShowDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
};

const DeleteMyAccountModal = ({
  showDeleteModal,
  setShowDeleteModal,
}: DeleteMyAccountModalProps) => {
  const { reset } = useNavigation<
    AuthStackNavigationProp & BaseStackNavigationProp
  >();
  const { theme } = useTheme();
  const { mutateAsync: deleteUser, isPending: deleteUserLoading } =
    useMutateDeleteUser(data => {
      if (data.status === 'success') {
        reset({
          index: 0,
          routes: [{ name: BaseScreens.UnAuthStack }],
        });
        setShowDeleteModal(false);
      }
    });
  return (
    <Modal
      transparent
      visible={showDeleteModal}
      animationType="fade"
      onRequestClose={() => setShowDeleteModal(false)}
    >
      <View style={styles.overlay}>
        <View
          style={[
            styles.modalContainer,
            {
              backgroundColor: theme.colors.backdrop,
              shadowColor: theme.colors.shadow,
            },
          ]}
        >
          <CustomText
            variant="heading3"
            style={[styles.title, { color: theme.colors.error[500] }]}
          >
            Delete Account
          </CustomText>
          <CustomText
            style={[styles.message, { color: theme.colors.textSecondary }]}
          >
            Are you sure you want to delete your account? This action cannot be
            reversed and all your data will be permanently deleted.
          </CustomText>

          <View style={styles.buttonContainer}>
            <Button
              size="sm"
              variant="secondary"
              style={{ flex: 1 }}
              onPress={() => setShowDeleteModal(false)}
            >
              {'Cancel'}
            </Button>
            <Button
              size="sm"
              style={{ flex: 1, backgroundColor: theme.colors.error[500] }}
              onPress={() => {
                deleteUser();
              }}
            >
              {'Delete'}
            </Button>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 10,
  },
  header: {
    paddingVertical: mvs(32),
    paddingHorizontal: ms(24),
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: mvs(8),
  },
  avatarText: {
    fontSize: ms(32),
    fontWeight: 'bold',
  },
  userPhone: {
    fontSize: ms(14),
  },
  menuCard: {
    flex: 1,
    borderTopLeftRadius: ms(24),
    borderTopRightRadius: ms(24),
    marginTop: mvs(-24),
    paddingTop: mvs(16),
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: mvs(16),
    paddingHorizontal: ms(16),
  },
  versionContainer: {
    alignItems: 'center',
    marginTop: mvs(32),
  },
  versionText: {
    fontSize: ms(12),
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: Dimensions.get('window').width * 0.85,
    borderRadius: 12,
    padding: 20,
    elevation: 10,
  },
  title: {
    // color: '#dc2626',
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    marginBottom: 25,
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: ms(10),
  },
  cancelText: {
    fontWeight: '600',
  },
  deleteText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default ProfileScreen;

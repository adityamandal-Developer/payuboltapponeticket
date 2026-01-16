import React, {
  useRef,
  useImperativeHandle,
  forwardRef,
  useCallback,
} from "react";
import { StyleSheet, useWindowDimensions } from "react-native";
import BottomSheetLib, {
  BottomSheetScrollView,
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
} from "@gorhom/bottom-sheet";

export type BottomSheetAutoHeightRef = {
  open: () => void;
  close: () => void;
};

type BottomSheetProps = {
  children: React.ReactNode;
  ref: React.Ref<BottomSheetLib | null>;
  onClose?: () => void;
  maxHeightRatio?: number;
  contentKey?: string | number;
  initialRatio?: number;
};

const BottomSheet = forwardRef<BottomSheetAutoHeightRef, BottomSheetProps>(
  ({ children, onClose, maxHeightRatio = 0.9, contentKey }, ref) => {
    const sheetRef = useRef<BottomSheetLib | null>(null);
    const { height: windowHeight } = useWindowDimensions();

    const maxDynamicContentSize = windowHeight * maxHeightRatio;

    // track if the sheet has *ever* been opened
    const hasOpenedRef = useRef(false);

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          opacity={0.5}
          pressBehavior="close"
        />
      ),
      []
    );

    const handleInternalClose = useCallback(() => {
      // Ignore the initial "fake" close fired on mount when index = -1
      if (!hasOpenedRef.current) return;

      onClose?.();
    }, [onClose]);

    useImperativeHandle(
      ref,
      () => ({
        open: () => {
          hasOpenedRef.current = true;
          sheetRef.current?.expand();
        },
        close: () => {
          sheetRef.current?.close();
        },
      }),
      []
    );

    return (
      <BottomSheetLib
        ref={sheetRef}
        index={-1}
        enablePanDownToClose
        enableDynamicSizing
        maxDynamicContentSize={maxDynamicContentSize}
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.background}
        handleIndicatorStyle={styles.handleIndicator}
        onClose={handleInternalClose}
      >
        <BottomSheetScrollView
          key={contentKey ?? "default"}
          style={styles.scroll}
          contentContainerStyle={styles.contentContainer}
          bounces={false}
        >
          {children}
        </BottomSheetScrollView>
      </BottomSheetLib>
    );
  }
);

const styles = StyleSheet.create({
  scroll: {
    width: "100%",
  },
  contentContainer: {
    paddingBottom: 24,
  },
  background: {
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    backgroundColor: "#F8F8F8",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 16,
  },
  handleIndicator: {
    backgroundColor: "#ccc",
  },
});

export default BottomSheet;
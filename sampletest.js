Test Case Example 

Scenario:

Feature: AccountSubscription
    Scenario: User navigates to AccountSubscription
        Given I am a user on the AccountSubscription screen
        When I navigate to the AccountSubscription
        Then I will be navigate to previous screen
        Then I press tabChangeBtn button
        Then the AccountSubscription loads successfully
        Then the FlatList should render without errors
        Then I press subscribe button
        And I can exit the screen without errors

//—------------------------------------------------------------------------------------------------------------------------// 


Test file: 
import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";
import * as helpers from "../../../../framework/src/Helpers";
import React from "react";
import AccountSubscription from "../../src/components/AccountSubscription";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";

// Test IDs object
const testIDs = {
  backBtn: "backBtn",
  tabChangeBtn: "tabChangeBtn",
  plansList: "plansList",
  expandBtn: "expandBtn",
  expandBtnOne: "expandBtnOne",
  subscribeBtn: "subscribeBtn",
  planBtn: "planBtn",
};

const subscribePlans = {
  id: "2",
  attributes: {
    name: "Monthly",
    subscription_category: "Bareeq Spark",
    price: "333.33",
    description: "thisndks fodjfjdkfkf dfj",
    line_items: [
      "Unlimited Products",
      "0% Transaction Fee",
      "All Payment Methods",
    ],
    currency: "AED",
    isSelected: false,
  },
  isExpand: false,
};

const subscribePlanExpanded = {
  ...subscribePlans,
  isExpand: true,
  attributes: { ...subscribePlans.attributes, isSelected: true },
};

const subscribePlanIdOne = {
  ...subscribePlans,
  attributes: {
    ...subscribePlans.attributes,
    isSelected: true,
    subscription_category: "Free",
  },
  isExpand: true,
};

const subscribePlanPrice = {
  ...subscribePlans,
  attributes: {
    ...subscribePlans.attributes,
    price: "",
  },
};
// Utility function for mock API calls
const MockApiCall = async (
  instance: any,
  response: any,
  error: any,
  apiCallID: any
) => {
  const addNew = new Message(getName(MessageEnum.RestAPIResponceMessage));
  addNew.addData(
    getName(MessageEnum.RestAPIResponceDataMessage),
    addNew.messageId
  );
  addNew.addData(
    getName(MessageEnum.RestAPIResponceSuccessMessage),
    JSON.parse(JSON.stringify(response))
  );
  addNew.addData(
    getName(MessageEnum.RestAPIResponceErrorMessage),
    JSON.parse(JSON.stringify(error))
  );
  instance[apiCallID] = addNew.messageId;
  runEngine.sendMessage("Unit Test", addNew);
};

const yearlyResponse = {
  data: [
    {
      id: "2",
      type: "subscription_type",
      attributes: {
        name: "Yearly",
        subscription_category: "Bareeq Spark+",
        price: "7777.0",
        description: "uhjkjkjjk kjkkjkj",
        line_items: ["nlimited Products ", " 0% Transaction Fee"],
        currency: "AED",
        isSelected:true
      },
    },
  ],
  difference_percentage: "50%",
};

const monthlyResponse = {
  data: [
    {
      id: "1",
      type: "subscription_type",
      attributes: {
        name: "Monthly",
        subscription_category: "Bareeq Spark",
        price: "333.33",
        description: "thisndks fodjfjdkfkf dfj",
        line_items: [
          "Unlimited Products",
          "0% Transaction Fee",
          "All Payment Methods",
        ],
        currency: "AED",
        isSelected:true
      },
    },
    {
      id: "3",
      type: "subscription_type",
      attributes: {
        name: "Monthly",
        subscription_category: "Free",
        price: "66.66",
        description: "dfgdfg",
        line_items: ["Unlimited Products", "0% Transaction Fee"],
        currency: "AED",
      },
    },
  ],
};

const activePlanMonthResponse = {
  subscriptions_id: 3,
  subscriptions_name: "Bareeq Spark",
  price: "2223.09",
  currency: "AED",
  subscriptions_type: "Monthly",
};
const activePlanYearResponse = {
  subscriptions_id: 3,
  subscriptions_name: "Bareeq Spark",
  price: "2223.09",
  currency: "AED",
  subscriptions_type: "Yearly",
};

const planDetailsResponse = {
  data: {
    id: "3",
    type: "subscription",
    attributes: {
      account_id: 406,
      subscription_type_id: 5,
      valid_to: "2026-03-27",
      valid_subscription: true,
      stripe_subscription_id: "sub_1R7DreClGlkxgCP63MaLpXru",
      subscription_name: "Bareeq Spark",
      subscription_price: "2000.0 AED / Year",
      subscription_discription:
        "The subscription will be renewed automatically on Mar 27, 2026. After that you will pay 2000.0 AED/Year.",
      suggestion:
        "If you cancel now, you can still access your subsription until Mar 27, 2026.",
    },
  },
};

const screenProps = {
  navigation: {
    goBack: jest.fn(),
    navigate: jest.fn(),
    addListener: jest
      .fn()
      .mockImplementation((focus: string, callback: Function) => {
        callback();
      }),
    getParam: jest.fn(),
  },
  route: {
    params: {
      planDetail: "",
      paymentMethodId: "",
    },
  },
  id: "AccountSubscription",
};

const feature = loadFeature(
  "./__tests__/features/AccountSubscription-scenario.feature"
);

defineFeature(feature, (test) => {
  let profileSubscriptionScreen: ShallowWrapper;
  let instance: AccountSubscription;

  beforeEach(() => {
    jest.resetModules();
    jest.useFakeTimers();
    jest.doMock("react-native", () => ({ Platform: { OS: "ios" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "ios");
  });

  const setupComponent = () => {
    profileSubscriptionScreen = shallow(
      <AccountSubscription {...screenProps} />
    );
    instance = profileSubscriptionScreen.instance() as AccountSubscription;
  };

  const simulatePress = (testID: string) => {
    const button = profileSubscriptionScreen.findWhere(
      (node) => node.prop("testID") === testID
    );
    if (button.length > 0) {
      button.first().simulate("press");
    } else {
      throw new Error(`${testID} not found`);
    }
  };

  test("User navigates to AccountSubscription", ({ given, when, then }) => {
    given("I am a user on the AccountSubscription screen", () => {
      setupComponent();
    });

    when("I navigate to the AccountSubscription", () => {
      instance.setState({ plansList: [] });
      instance.handleSubscribeButton();
      instance.setState({ plansList: [subscribePlans] });
      instance.handleSubscribeButton();
      instance.setState({ isLoading: true });
      instance.LoadingIndicator();
      instance.setState({ isLoading: false });
      instance.renderPlans({ item: subscribePlans });
      instance.renderPlans({ item: subscribePlanExpanded });
      instance.renderPlans({ item: subscribePlanIdOne });
      instance.renderPlans({ item: subscribePlanPrice });
      instance.topTab();
      instance.radioButton(true, "1");
      instance.radioButton(false, "2");
      instance.upDownArrow(true);
      instance.upDownArrow(false);
      instance.viewDetailsText(true);
      instance.viewDetailsText(false);
      instance.featureView(["Saurabh", "Soni"]);
      instance.onExpand("1");
      instance.onExpand("2");
      instance.onSelect("1");
      instance.onSelect("2");
      instance.onChangeTab(1);
      instance.onChangeTab(2);
      instance.onChangeTab(0);
      instance.onPressGoBack();
      instance.closeConfimrationModal();
      instance.openConfimrationModal();
      instance.onPressSubscribeButton();
      instance.togglePlanSubscribedModal();

      jest.advanceTimersByTime(100);
    });

    then("I will be navigate to previous screen", () => {
      simulatePress(testIDs.backBtn);
    });

    then("I press tabChangeBtn button", () => {
      simulatePress(testIDs.tabChangeBtn);
      expect(instance.state.topTab.monthly.tabIndex).toBe(1);
      expect(instance.state.topTab.yearly.tabIndex).toBe(2);
    });

    then("the AccountSubscription loads successfully", () => {
      MockApiCall(
        instance,
        monthlyResponse,
        {},
        "monthlySubscriptionPlanApiCallId"
      );
      MockApiCall(
        instance,
        yearlyResponse,
        {},
        "yearlySubscriptionPlanApiCallId"
      );
      instance.handleMonthlyAndYearlyPlans(undefined);

      MockApiCall(instance, activePlanMonthResponse, {}, "activePlanApiCallId");
      instance.handleActiveSubscribedPlan(activePlanYearResponse);
      instance.handleActiveSubscribedPlan({
        message: "Not Active Subscription Plan",
      });

      MockApiCall(
        instance,
        planDetailsResponse,
        {},
        "subscriptionPlanDetailsApiCallId"
      );
      instance.handleSubscribePlanDetails({ data: undefined });

      MockApiCall(
        instance,
        {
          message: "Subscription canceled successfully",
        },
        {},
        "subscriptionPlanCancelApiCallId"
      );
      instance.handleSubscribePlanCancel(undefined);

      MockApiCall(
        instance,
        {
          message: "Subscription active",
        },
        {},
        "subscribePlanApiCallId"
      );
    });

    then("the FlatList should render without errors", () => {
      instance.setState({ isLoading: false });
      let plansFlatlist = profileSubscriptionScreen.findWhere(
        (node) => node.prop("testID") === testIDs.plansList
      );

      // Check the keyExtractor
      const key = plansFlatlist.props().keyExtractor(subscribePlans, 2);
      expect(key).toBe("2");

      // Check the renderItem
      const renderedItem = plansFlatlist
        .props()
        .renderItem({ item: subscribePlans });
      expect(renderedItem).toBeTruthy();

      // Find the expand button inside the renderitem
      const itemWrapper = shallow(
        plansFlatlist.props().renderItem({ item: subscribePlans })
      );

      const cardButtonWrapper = itemWrapper.findWhere(
        (node) => node.prop("testID") === testIDs.planBtn
      );
      cardButtonWrapper.simulate("press");

      const buttonWrapper = itemWrapper.findWhere(
        (node) => node.prop("testID") === testIDs.expandBtnOne
      );
      buttonWrapper.simulate("press");

      const buttonWrapperOne = itemWrapper.findWhere(
        (node) => node.prop("testID") === testIDs.expandBtn
      );
      buttonWrapperOne.simulate("press");

      // Check the ListEmptyComponent
      const emptyComponent = shallow(plansFlatlist.props().ListEmptyComponent);
      expect(emptyComponent.exists()).toBe(true);

      // Check the ListFooterComponent
      const footerComponent = shallow(
        plansFlatlist.props().ListFooterComponent
      );
      expect(footerComponent.exists()).toBe(true);

      // Check the ItemSeparatorComponent
      const itemSeparator = plansFlatlist.props().ItemSeparatorComponent();
      expect(itemSeparator).toBeTruthy();

      // Check the getItemLayout
      const getItemLayout = plansFlatlist.props().getItemLayout;

      // Test the layout for different indices
      const layoutForIndex0 = getItemLayout(null, 0);
      const layoutForIndex1 = getItemLayout(null, 1);
      const layoutForIndex2 = getItemLayout(null, 2);

      // Ensure getItemLayout returns the correct layout values
      expect(layoutForIndex0).toEqual({ length: 148, offset: 0, index: 0 });
      expect(layoutForIndex1).toEqual({ length: 148, offset: 148, index: 1 });
      expect(layoutForIndex2).toEqual({ length: 148, offset: 296, index: 2 });
    });

    then("I press subscribe button", () => {
      simulatePress(testIDs.subscribeBtn);
    });

    then("I can exit the screen without errors", () => {
      instance.componentWillUnmount();
      expect(profileSubscriptionScreen).toBeTruthy();
    });
  });
});

//—------------------------------------------------------------------------------------------------------------------------//


UI file:
import React from "react";
// Customizable Area Start
import {
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  View,
  StatusBar,
  SafeAreaView,
  FlatList,
  ActivityIndicator,
} from "react-native";
import ProfileSubscriptionController, {
  Props,
  SubscriptionPlan,
  fonts,
} from "../components/ProfileSubscriptionController";
import {
  backArrow,
  downArrow,
  emptyCircle,
  fillCircle,
  greenTicket,
  rightTick,
  upArrow,
} from "../assets";
import LinearGradient from "react-native-linear-gradient";
import LinearTextGradient from "react-native-linear-text-gradient";
import { ConfirmationModal } from "../../../../components/src/ConfirmationModal";
const configJSON = require("../config");
// Customizable Area End

export default class AccountSubscription extends ProfileSubscriptionController {
  constructor(props: Props) {
    super(props);
    // Customizable Area Start
    // Customizable Area End
  }

  // Customizable Area Start
  topTab = () => (
    <View style={styles.topTabView}>
      {Object.keys(this.state.topTab).map((tabKey: string) => {
        const tab = this.state.topTab[tabKey];
        return (
          <TouchableOpacity
            testID="tabChangeBtn"
            key={tab.tabIndex}
            onPress={() => this.onChangeTab(tab.tabIndex)}
            style={[styles.tabView, tab.isActive && styles.tabViewActive]}
          >
            <Text
              style={[styles.tabText, tab.isActive && styles.tabTextActive]}
              allowFontScaling={false}
              numberOfLines={1}
            >
              {tab.name}
            </Text>
            {tab.savePercent !== "0" && (
              <View style={styles.saveView}>
                <Text
                  style={styles.saveText}
                  allowFontScaling={false}
                  numberOfLines={1}
                >
                  {configJSON.saveText} {tab.savePercent}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );

  radioButton = (isSelected: boolean, id: string) => {
    return (
      <TouchableOpacity
        activeOpacity={0.6}
        onPress={() => this.onSelect(id)}
        testID="expandBtnOne"
      >
        <Image
          source={isSelected ? fillCircle : emptyCircle}
          style={styles.nameImage}
        />
      </TouchableOpacity>
    );
  };
  upDownArrow = (isExpand: boolean) => (
    <Image source={isExpand ? upArrow : downArrow} style={styles.nameImage} />
  );

  viewDetailsText = (isExpand: boolean) => (
    <Text
      style={styles.planDetailsText}
      allowFontScaling={false}
      numberOfLines={1}
    >
      {isExpand ? configJSON.viewLessText : configJSON.planDetailsText}
    </Text>
  );

  featureView = (features: string[]) => (
    <View style={styles.expandView}>
      {features.map((feature, index) => (
        <View
          style={[styles.featureRow, index !== 0 && styles.featureMargin]}
          key={index}
        >
          <Image source={rightTick} style={styles.nameImage} />
          <Text
            style={styles.featureText}
            allowFontScaling={false}
            numberOfLines={2}
          >
            {feature}
          </Text>
        </View>
      ))}
    </View>
  );

  renderPlans = ({ item }: { item: SubscriptionPlan }) => {
    const plans = this.getPlanItems(item);
    return (
      <TouchableOpacity
        activeOpacity={1}
        key={plans.id}
        onPress={() => this.navigateToSubscriptionDetailsScreen(item.id)}
        testID="planBtn"
      >
        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          locations={[0, 1, 0.5, 1]}
          colors={
            plans.isExpand ? this.state.gradientColors : this.state.whiteColor
          }
          style={{
            borderRadius: 16,
            padding: plans.isExpand && plans.title !== "Free" ? 1 : 0,
          }}
        >
          <View
            style={[
              styles.planView,
              plans.isExpand &&
                plans.title !== "Free" &&
                styles.planViewIsExpand,
              plans.isExpand &&
                plans.title == "Free" &&
                styles.planViewIsExpandFree,
            ]}
          >
            <View style={styles.infoView}>
              <View style={styles.nameRow}>
                <LinearTextGradient
                  style={styles.planTitle}
                  locations={[0.2, 0.3, 1]}
                  colors={
                    plans.title === "Free"
                      ? this.state.textBlackColor
                      : this.state.textGradientColors
                  }
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  text={plans.title}
                />
                {this.radioButton(plans.isSelected, plans.id)}
              </View>
              <Text
                style={styles.planDesText}
                allowFontScaling={false}
                numberOfLines={2}
              >
                {plans.description}
              </Text>
              {Number(plans.price) > 0 ? (
                <Text
                  style={styles.planPriceText}
                  allowFontScaling={false}
                  numberOfLines={1}
                >
                  {plans.price} {plans.currency} / {plans.planType}
                </Text>
              ) : null}
            </View>
            {plans.feature ? this.featureView(plans.line_items) : null}
            <TouchableOpacity
              testID="expandBtn"
              style={styles.planDetailsView}
              activeOpacity={0.6}
              onPress={() => this.onExpand(plans.id)}
            >
              {this.viewDetailsText(plans.isExpand)}
              {this.upDownArrow(plans.isExpand)}
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  LoadingIndicator = () => (
    <View style={styles.emptyView}>
      <View style={styles.loaderInnerView}>
        <Text style={styles.emptyText}>Loading...</Text>
        <ActivityIndicator size={"small"} color={"#000"} />
      </View>
    </View>
  );

  EmptyContainer = () => (
    <View style={styles.emptyView}>
      <Text style={styles.emptyText} allowFontScaling={false} numberOfLines={1}>
        {configJSON.emptyMessage}
      </Text>
    </View>
  );

  // Customizable Area End

  render() {
    const { isEnabled, bgColor, textColor } = this.handleSubscribe();
    return (
      // Customizable Area Start
      <View style={styles.container}>
        <StatusBar barStyle={"dark-content"} backgroundColor={"#FFFFFF"} />
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <TouchableOpacity
              testID="backBtn"
              onPress={this.navigateToBackScreen}
              style={styles.backArrowView}
            >
              <Image source={backArrow} style={styles.image} />
            </TouchableOpacity>
            <View style={styles.headerView}>
              <Text style={styles.headerText} allowFontScaling={false}>
                {configJSON.mySubscriptionText}
              </Text>
            </View>
            <View style={styles.backArrowView}></View>
          </View>
          <View style={styles.mainContainer} testID="mainContainer">
            <View style={styles.headerTitleView}>
              <Text style={styles.freeTitleText} allowFontScaling={false}>
                {this.state.activePlan.planName}
              </Text>
              <Text style={styles.freeDesText} allowFontScaling={false}>
                {this.state.activePlan.planAmount}
              </Text>
            </View>
            {this.topTab()}
            <View style={styles.listView}>
              {this.state.isLoading ? (
                this.LoadingIndicator()
              ) : (
                <FlatList
                  testID="plansList"
                  data={this.state.plansList}
                  contentContainerStyle={styles.listContainer}
                  keyExtractor={(_, index) => {
                    return `${index}`;
                  }}
                  renderItem={this.renderPlans}
                  showsVerticalScrollIndicator={false}
                  ListEmptyComponent={this.EmptyContainer()}
                  ListFooterComponent={<View style={styles.listFooter} />}
                  ItemSeparatorComponent={() => (
                    <View style={styles.seperator} />
                  )}
                  keyboardDismissMode="on-drag"
                  keyboardShouldPersistTaps="handled"
                  initialNumToRender={10}
                  bounces={false}
                  bouncesZoom={false}
                  maxToRenderPerBatch={10}
                  windowSize={5}
                  removeClippedSubviews={true}
                  getItemLayout={(_, index) => ({
                    length: 148,
                    offset: 148 * index,
                    index,
                  })}
                />
              )}
            </View>
            {!this.handleSubscribeButton() ? (
              <TouchableOpacity
                style={[styles.subscribeBtn, { backgroundColor: bgColor }]}
                activeOpacity={0.6}
                testID="subscribeBtn"
                onPress={this.onPressSubscribe}
                disabled={isEnabled}
              >
                {this.state.isSubscribeLoading ? (
                  <View style={styles.loaderInnerView}>
                    <Text style={styles.subscribeBtnText}>Loading{"... "}</Text>
                    <ActivityIndicator size={"small"} color={"#FFFFFF"} />
                  </View>
                ) : (
                  <Text
                    testID="SubscribeText"
                    style={[styles.subscribeBtnText, { color: textColor }]}
                    allowFontScaling={false}
                    numberOfLines={3}
                  >
                    {configJSON.subscribe}
                  </Text>
                )}
              </TouchableOpacity>
            ) : (
              <></>
            )}
          </View>
          <ConfirmationModal
            testId="SubscribePlanModal"
            isVisible={this.state.isPlanSubscribed}
            onClose={this.togglePlanSubscribedModal}
            headingText={configJSON.modalHeadingPlanSubscribed}
            descriptionText={configJSON.modalDesPlanSubscribed}
            buttonText={configJSON.modalBtnPlanSubscribed}
            icon={greenTicket}
          />
        </SafeAreaView>
      </View>
      // Customizable Area End
    );
  }
}

const styles = StyleSheet.create({
  // Customizable Area Start
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header: {
    marginTop: 10,
    height: 44,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  backArrowView: {
    height: 44,
    width: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    height: 16,
    width: 16,
  },
  headerView: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  headerText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#1D1C1A",
    fontWeight: "700",
    fontFamily: fonts.amentiBold,
  },
  mainContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerTitleView: {
    marginTop: 24,
    marginBottom: 24,
    alignItems: "flex-start",
    backgroundColor: "#FAFAF9",
    padding: 16,
    borderRadius: 16,
  },
  freeTitleText: {
    fontFamily: fonts.montserratBold,
    fontWeight: "700",
    fontSize: 14,
    lineHeight: 22,
    color: "#1D1C1A",
  },
  freeDesText: {
    marginTop: 8,
    fontFamily: fonts.amentiRegular,
    fontWeight: "500",
    fontSize: 12,
    lineHeight: 16,
    color: "#78716C",
  },
  subscribeTextImage: {
    resizeMode: "cover",
  },
  headerTitle: {
    fontFamily: fonts.amentiBold,
    fontWeight: "700",
    fontSize: 30,
    color: "#000000",
    textAlign: "center",
  },
  headerDes: {
    marginTop: 12,
    fontFamily: fonts.montserratRegular,
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 22,
    color: "#3B3A37",
    textAlign: "center",
  },
  topTabView: {
    paddingVertical: 5,
    paddingHorizontal: 4,
    flexDirection: "row",
    alignItems: "center",
  },
  tabView: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 3,
    backgroundColor: "#FFFFFF",
  },
  tabViewActive: {
    borderWidth: 1,
    borderColor: "#0A0A0A",
    borderRadius: 50,
  },
  tabText: {
    fontFamily: fonts.montserratBold,
    fontWeight: "700",
    fontSize: 14,
    lineHeight: 22,
    color: "#78716C",
  },
  tabTextActive: {
    fontFamily: fonts.montserratBold,
    fontWeight: "700",
    fontSize: 14,
    lineHeight: 22,
    color: "#0A0A0A",
  },
  saveView: {
    marginLeft: 8,
    paddingHorizontal: 5,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: "#34D399",
    borderRadius: 50,
    backgroundColor: "#ECFDF5",
  },
  saveText: {
    fontFamily: fonts.amentiBold,
    fontWeight: "500",
    fontSize: 12,
    color: "#059669",
  },
  listView: {
    marginTop: 16,
    flex: 1,
  },
  listContainer: {
    flexGrow: 1,
  },
  listFooter: {
    marginBottom: 30,
  },
  seperator: {
    marginVertical: 8,
  },
  planView: {
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 12,
    paddingRight: 8,
    borderWidth: 1,
    borderColor: "#E7E5E4",
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
  },
  planViewIsExpand: {
    borderWidth: 0,
  },
  planViewIsExpandFree: {
    borderColor: "#0A0A0A",
  },
  infoView: {
    marginRight: 4,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  planTitle: {
    fontFamily: fonts.amentiBold,
    fontWeight: "700",
    fontSize: 24,
    lineHeight: 32,
    color: "#0A0A0A",
    letterSpacing: 0.5,
  },
  nameImage: {
    resizeMode: "cover",
  },
  planDesText: {
    fontFamily: fonts.amentiRegular,
    fontWeight: "500",
    fontSize: 12,
    lineHeight: 16,
    color: "#0A0A0A",
    marginVertical: 8,
  },
  planPriceText: {
    fontFamily: fonts.montserratRegular,
    fontWeight: "600",
    fontSize: 12,
    lineHeight: 18,
    color: "#1C1917",
    marginBottom: 8,
  },
  planDetailsView: {
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
  },
  planDetailsText: {
    fontFamily: fonts.montserratBold,
    fontWeight: "600",
    fontSize: 12,
    lineHeight: 18,
    color: "#57534E",
    marginRight: 2,
  },
  expandView: {
    backgroundColor: "#FAFAF9",
    marginTop: 4,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureMargin: {
    marginTop: 16,
  },
  featureText: {
    marginLeft: 8,
    fontFamily: fonts.montserratBold,
    fontWeight: "600",
    fontSize: 12,
    lineHeight: 18,
    color: "#0A0A0A",
  },
  subscribeBtn: {
    marginTop: 46,
    backgroundColor: "#111110",
    borderRadius: 100,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  subscribeBtnText: {
    color: "#FFFFFF",
    fontFamily: fonts.amentiBold,
    fontWeight: "700",
    fontSize: 16,
    lineHeight: 24,
    textTransform: "capitalize",
  },
  loaderInnerView: {
    flexDirection: "row",
    alignItems: "center",
  },
  emptyView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontFamily: fonts.amentiRegular,
    fontSize: 14,
    lineHeight: 22,
    color: "#000000",
  },
  // Customizable Area End
});

//—------------------------------------------------------------------------------------------------------------------------//


 
Controller file:
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Platform } from "react-native";
const configJSON = require("../config");

// Customizable Area Start
import { getStorageData } from "../../../../framework/src/Utilities";

// fonts constant
export const fonts = {
  amentiRegular: Platform.select({
    ios: "Amenti-Regular",
    android: "AmentiRegular",
  }),
  amentiBold: Platform.select({
    ios: "Amenti-Bold",
    android: "AmentiBold",
  }),
  montserratRegular: Platform.select({
    ios: "Montserrat-Regular",
    android: "MontserratRegular",
  }),
  montserratBold: Platform.select({
    ios: "Montserrat-Bold",
    android: "MontserratBold",
  }),
};
export interface TopTabItem {
  name: string;
  tabIndex: number;
  savePercent: string;
  isActive: boolean;
}
export interface SubscriptionPlan {
  id: string;
  attributes: {
    name: string;
    subscription_category: string;
    price: string;
    description: string;
    line_items: string[];
    currency: string;
    subscription_name?: string;
    subscription_price?: string;
    subscription_type_id?: number;
    valid_to?: string;
    subscription_discription?: string;
    suggestion?: string;
    isSelected: boolean;
  };
  isExpand: boolean;
}
// Customizable Area End

export interface Props {
  navigation: any;
  id: string;
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  topTab: {
    [key: string]: TopTabItem;
  };
  plansList: SubscriptionPlan[];
  gradientColors: string[];
  whiteColor: string[];
  textGradientColors: string[];
  textBlackColor: string[];
  planDetails: SubscriptionPlan;
  isLoading: boolean;
  activePlan: {
    planName: string;
    planAmount: string;
  };
  isConfirmationModal: boolean;
  isSubscriptionDetails: boolean;
  isCancelLoading: boolean;
  activePlanId: number;
  dialogVisible: boolean;
  isSubscribeLoading: boolean;
  selectedPlanId: string;
  isPlanSubscribed: boolean;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class ProfileSubscriptionController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  monthlySubscriptionPlanApiCallId: string = "";
  yearlySubscriptionPlanApiCallId: string = "";
  activePlanApiCallId: string = "";
  subscribePlanApiCallId: string = "";
  subscriptionPlanDetailsApiCallId: string = "";
  subscriptionPlanCancelApiCallId: string = "";
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);

    // Customizable Area Start
    this.subScribedMessages = [
      getName(MessageEnum.RestAPIResponceMessage),
      getName(MessageEnum.RestAPIResponceDataMessage),
      getName(MessageEnum.NavigationPayLoadMessage),
    ];

    this.state = {
      topTab: {
        monthly: {
          name: "Monthly",
          tabIndex: 1,
          savePercent: "0",
          isActive: true,
        },
        yearly: {
          name: "Yearly",
          tabIndex: 2,
          savePercent: "0",
          isActive: false,
        },
      },
      plansList: [],
      gradientColors: ["#FF1ABE", "#FF7017", "#0073FF", "#FF1ABE"],
      whiteColor: ["#FFFFFF", "#FFFFFF", "#FFFFFF", "#FFFFFF"],
      textGradientColors: ["#3191FC", "#D76EC7", "#FC8033"],
      textBlackColor: ["#0A0A0A", "#0A0A0A", "#0A0A0A"],
      planDetails: {} as SubscriptionPlan,
      isLoading: false,
      activePlan: {
        planName: "Free",
        planAmount: "0 AED / Month",
      },
      isConfirmationModal: false,
      isSubscriptionDetails: false,
      isCancelLoading: false,
      activePlanId: 0,
      dialogVisible: false,
      isSubscribeLoading: false,
      selectedPlanId: "",
      isPlanSubscribed: false,
    };
    // Customizable Area End
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }

  async receive(from: string, message: Message) {
    // Customizable Area Start
    runEngine.debugLog("Message Recived", message);
    this.handleApiPayload(message);
    // Customizable Area End
  }

  async componentDidMount() {
    super.componentDidMount();
    // Customizable Area Start
    this.props.navigation.addListener("focus", () => {
      this.fetchActiveSubscribedPlan();
      this.fetchYearlySubscriptionPlans();
      setTimeout(() => {
        this.fetchMonthlySubscriptionPlans();
      }, 200);
      if (this.props.navigation.router.params) {
        const activePlanId = this.props.navigation.router.params.planId;
        this.setState({ activePlanId: activePlanId });
      }
      this.fetchSubscribedPlanDetails();
    });
    // Customizable Area End
  }

  // Customizable Area Start

  //** Handler function for manage all api response */
  handleApiPayload(message: Message) {
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );
      const responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      switch (apiCallId) {
        case this.monthlySubscriptionPlanApiCallId:
        case this.yearlySubscriptionPlanApiCallId:
          this.handleMonthlyAndYearlyPlans(responseJson);
          break;
        case this.activePlanApiCallId:
          this.handleActiveSubscribedPlan(responseJson);
          break;
        case this.subscribePlanApiCallId:
          this.handleSubscribePlan(responseJson);
          break;
        case this.subscriptionPlanDetailsApiCallId:
          this.handleSubscribePlanDetails(responseJson);
          break;
        case this.subscriptionPlanCancelApiCallId:
          this.handleSubscribePlanCancel(responseJson);
          break;
      }
    }
  }

  //** Handler function for handle monthly and yearly api response */
  handleMonthlyAndYearlyPlans = (response: any) => {
    if (!response) return;
    const { data, difference_percentage } = response;
    if (data) {
      const updatedPlans = data.map((plan: SubscriptionPlan) => ({
        ...plan,
        isExpand: false,
      }));
      const selectedPlan = updatedPlans.find(
        (plan: SubscriptionPlan) => plan?.attributes?.isSelected
      );
      if (selectedPlan?.attributes?.isSelected) {
        this.setState({ selectedPlanId: selectedPlan.id });
      }
      this.setState({ plansList: updatedPlans, isLoading: false });
    }

    if (difference_percentage) {
      const updateSavePercent = {
        topTab: {
          ...this.state.topTab,
          yearly: {
            ...this.state.topTab.yearly,
            savePercent: difference_percentage,
          },
        },
      };
      this.setState(updateSavePercent);
    }
  };

  //** Handler function for handle active subsribed plan api response */
  handleActiveSubscribedPlan = (response: any) => {
    if (response.message === "Not Active Subscription Plan") {
      this.setState({
        activePlan: {
          planName: "Free",
          planAmount: "0 AED / Month",
        },
      });
    }
    if (response.message !== "Not Active Subscription Plan") {
      this.setState({
        activePlan: {
          planName: response.subscriptions_name,
          planAmount: `${response.price} ${response.currency} / ${
            response.subscriptions_type === "Monthly" ? "Month" : "Year"
          }`,
        },
      });
    }
  };

  //** Handler function for handle subsribe plan api response */
  handleSubscribePlan = (response: any) => {
    if (response.message === "Subscription active") {
      this.togglePlanSubscribedModal();
      this.fetchMonthlySubscriptionPlans();
    }
  };

  //** Handler function for handle subsribe plan details api response */
  handleSubscribePlanDetails = (response: any) => {
    const { data } = response;
    if (!data) {
      this.setState({ isSubscriptionDetails: false });
    } else {
      this.setState({ planDetails: data, isSubscriptionDetails: true });
    }
  };

  //** Handler function for handle subsribe plan details cancel subscription api response */
  handleSubscribePlanCancel = (response: any) => {
    if (!response) return;
    if (response.message === "Subscription canceled successfully") {
      this.openConfimrationModal();
    }
  };

  //** Manage top tab change */
  onChangeTab = (tabIndex: number) => {
    const updateTabState = (activeTabIndex: number) => {
      return {
        topTab: {
          ...this.state.topTab,
          monthly: {
            ...this.state.topTab.monthly,
            isActive: activeTabIndex === 1,
          },
          yearly: {
            ...this.state.topTab.yearly,
            isActive: activeTabIndex === 2,
          },
        },
        plansList: [],
        selectedPlanId: "",
      };
    };

    switch (tabIndex) {
      case 1:
        this.setState(updateTabState(1));
        this.fetchMonthlySubscriptionPlans();
        break;

      case 2:
        this.setState(updateTabState(2));
        this.fetchYearlySubscriptionPlans();
        break;

      default:
        break;
    }
  };

  //** Select specific list item based on the id */
  onSelect = (id: string): void => {
    this.setState((prevState: S) => {
      const selectedPlan = prevState.plansList.find((plan) => plan.id === id);
      const isFreePlan =
        selectedPlan &&
        selectedPlan.attributes.subscription_category === "Free";
      const isSelected = prevState.selectedPlanId === id;

      let selectedPlanId: string;
      if (isFreePlan) {
        selectedPlanId = "";
      } else {
        if (isSelected) {
          selectedPlanId = "";
        } else {
          selectedPlanId = id;
        }
      }

      return {
        selectedPlanId,
        plansList: prevState.plansList.map((plan: SubscriptionPlan) => {
          if (plan.id === id) {
            return {
              ...plan,
              attributes: {
                ...plan.attributes,
                isSelected: !plan.attributes.isSelected,
              },
            };
          }
          return {
            ...plan,
            isExpand: false,
            attributes: { ...plan.attributes, isSelected: false },
          };
        }),
      };
    });
  };

  //** Expand specific list item based on the id */
  onExpand = (id: string): void => {
    this.setState((prevState: S) => ({
      plansList: prevState.plansList.map((plan: SubscriptionPlan) => {
        if (plan.id === id) {
          return {
            ...plan,
            isExpand: !plan.isExpand,
          };
        }
        return {
          ...plan,
          isExpand: false,
          attributes: { ...plan.attributes, isSelected: false },
        };
      }),
    }));
  };

  //** Handle subscribe plan button */
  onPressSubscribeButton = () => {
    this.setState({ isSubscribeLoading: true });
    const uniqueKey = {
      key: "FromSubscriptionScreen",
      headingName: "Payment method",
    };
    setTimeout(() => {
      this.props.navigation.navigate("PaymentMethod", uniqueKey);
    }, 100);
  };

  //** Handle subscribe plan */
  onPressSubscribe = async () => {
    this.setState({ isSubscribeLoading: true });

    const header = {
      "Content-Type": configJSON.apiContentType,
      token: await getStorageData("token"),
    };
    const bodyData = {
      subscription_type_id: Number(this.state.selectedPlanId),
      // payment_method: paymentMethod,
      token_card: "tok_visa",
    };

    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    this.subscribePlanApiCallId = requestMessage.messageId;

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      configJSON.httpPostMethod
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      configJSON.subscribePlanEndPoint
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestBodyMessage),
      JSON.stringify(bodyData)
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);
  };

  //** Navigate to back screen function */
  navigateToBackScreen = () => {
    this.props.navigation.goBack();
  };

  //** Navigate to subscription details screen with prop data */
  navigateToSubscriptionDetailsScreen = (planId: string) => {
    this.props.navigation.navigate("AccountSubscriptionDetails", {
      planId: Number(planId),
    });
    this.setState({
      topTab: {
        monthly: {
          ...this.state.topTab.monthly,
          isActive: true,
        },
        yearly: {
          ...this.state.topTab.yearly,
          isActive: false,
        },
      },
      selectedPlanId: "",
    });
  };

  //** Handle cancel subscription plan */
  onPressCancelSubscription = async () => {
    this.setState({ isCancelLoading: true, dialogVisible: false });
    const header = {
      "Content-Type": configJSON.apiContentType,
      token: await getStorageData("token"),
    };
    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    this.subscriptionPlanCancelApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      configJSON.httpDeleteMethod
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      `${configJSON.cancelSubscriptionEndPoint}${Number(
        this.state.planDetails.id
      )}`
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);
  };

  //** Api function for getting the monthly subscription plans */
  fetchMonthlySubscriptionPlans = async () => {
    this.setState({ isLoading: true });
    const header = {
      "Content-Type": configJSON.apiContentType,
      token: await getStorageData("token"),
    };
    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    this.monthlySubscriptionPlanApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      configJSON.httpGetMethod
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      configJSON.monthlySubscriptionPlanEndPoint
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);
  };

  //** Api function for getting the yearly subscription plans */
  fetchYearlySubscriptionPlans = async () => {
    this.setState({ isLoading: true });
    const header = {
      "Content-Type": configJSON.apiContentType,
      token: await getStorageData("token"),
    };
    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    this.yearlySubscriptionPlanApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      configJSON.httpGetMethod
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      configJSON.yearlySubscriptionPlanEndPoint
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);
  };

  //** Api function for getting the subscribed plan */
  fetchActiveSubscribedPlan = async () => {
    const header = {
      "Content-Type": configJSON.apiContentType,
      token: await getStorageData("token"),
    };
    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    this.activePlanApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      configJSON.httpGetMethod
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      configJSON.activePlanEndPoint
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);
  };

  //** Api function for getting the subscribed plan details */
  fetchSubscribedPlanDetails = async () => {
    const header = {
      "Content-Type": configJSON.apiContentType,
      token: await getStorageData("token"),
    };
    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    this.subscriptionPlanDetailsApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      configJSON.httpGetMethod
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      configJSON.subscribePlanEndPoint
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);
  };

  //** Subscribe button show/hide handler */
  handleSubscribeButton = () => {
    return this.state.plansList.length === 0;
  };

  //** Subscribe button enable/disable handler */
  handleSubscribe = () => {
    const { isSubscribeLoading, selectedPlanId } = this.state;
    const isEnabled = isSubscribeLoading || selectedPlanId === "";
    let bgColor;
    let textColor;

    if (isEnabled) {
      if (isSubscribeLoading) {
        bgColor = "#111110";
      } else {
        bgColor = "#E7E5E4";
      }
      textColor = "#A8A29E";
    } else {
      bgColor = "#111110";
      textColor = "#FFFFFF";
    }

    return { isEnabled, bgColor, textColor };
  };

  //** Get single plan data */
  getPlanItems = (item: SubscriptionPlan) => {
    return {
      id: item?.id,
      isExpand: item?.isExpand,
      isSelected: item?.attributes.isSelected,
      description: item?.attributes?.description,
      price: item?.attributes?.price,
      currency: item?.attributes?.currency,
      line_items: item?.attributes?.line_items,
      feature: item?.isExpand && item?.attributes?.line_items?.length > 0,
      title: item?.attributes?.subscription_category,
      planType: item?.attributes?.name === "Monthly" ? "Month" : "Year",
    };
  };

  //** Open confirmation modal */
  openConfimrationModal = () => {
    this.setState({
      isConfirmationModal: !this.state.isConfirmationModal,
    });
  };

  //** Close confirmation modal */
  closeConfimrationModal = () => {
    this.setState({
      isConfirmationModal: !this.state.isConfirmationModal,
      isCancelLoading: !this.state.isCancelLoading,
    });
  };

  //** navigate and Toggle confirmation modal */
  onPressGoBack = () => {
    this.navigateToBackScreen();
    this.closeConfimrationModal();
  };

  //** Toggle confirmation dialog modal */
  toggleDialog = () => {
    this.setState({ dialogVisible: !this.state.dialogVisible });
  };

  //** Toggle plan subscribed confirmation modal */
  togglePlanSubscribedModal = () => {
    this.setState({
      isPlanSubscribed: !this.state.isPlanSubscribed,
      isSubscribeLoading: false,
    });
  };
  // Customizable Area End
}




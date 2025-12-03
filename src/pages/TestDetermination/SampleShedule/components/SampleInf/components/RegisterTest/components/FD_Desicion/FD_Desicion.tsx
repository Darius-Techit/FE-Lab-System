import { useState, useEffect } from "react";
import Modal from "../../../../../../../../../components/Modal/Modal";
import ModalBody from "../../../../../../../../../components/Modal/ModalBody";
import ModalHeader from "../../../../../../../../../components/Modal/ModalHeader";
import { IRegisterTest, StageFDData } from "../../../../../../../../../interface/RegisterTest";
import { Toast } from "../../../../../../../../../utils/helper/Toasts";
import RegisterTestApi from "../../../../../../../../../api/RegisterTest/RegisterTest";
import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import Button from "../../../../../../../../../components/common/Button";
import TextArea from "../../../../../../../../../components/common/TextArea";
import Select from "../../../../../../../../../components/common/Select";
import UploadFile from "../../../../../../../../../components/common/UploadFile";
// import Select from "../../../../../../../../../components/Select";
// import UploadFile from "../../../../../../../../../components/UploadFile";

type Props = {
  registerTestData: IRegisterTest;
  getNameColumn: string;
  setGetNameColumn: (column: string) => void;
  setRefreshKey: (item: any) => void;
};

export interface IValidationErrors {
  stage: string;
  attachment: string;
  comment: string;
  comment_retest: string;
  comment_internal_lr: string;
  comment_official_lr: string;
  comment_cma_risky_list: string;
  comment_factory_disclaimer: string;
}

const FD_Desicion = ({
  registerTestData,
  getNameColumn,
  setGetNameColumn,
  setRefreshKey,
}: Props) => {
  // console.log(registerTestData)

  const [openModalTestType, setOpenModalTestType] = useState<boolean>(false);
  const [failItemData, setFailItemData] = useState<any>([]);
  const [checkDisplayFormRetest, setCheckDisplayFormRetest] = useState(false);
  const [checkDisplayFormPassFirst, setCheckDisplayFormPassFirst] =
    useState(false);
  const [checkDisplayFormInternalLR, setCheckDisplayFormInternalLR] =
    useState(false);
  const [checkDisplayFormOfficialLR, setCheckDisplayFormOfficialLR] =
    useState(false);
  const [checkDisplayFormRetestNextStage, setCheckDisplayFormRetestNextStage] =
    useState(false);
  const [checkDisplayFormCMARiskyList, setCheckDisplayFormCMARiskyList] =
    useState(false);
  const [
    checkDisplayFormFactoryDisclaimer,
    setCheckDisplayFormFactoryDisclaimer,
  ] = useState(false);

  const [attachmentFile, setAttachmentFile] = useState<any>();

  const [validationErrors, setValidationErrors] = useState<
    IValidationErrors | any
  >();
  const [resetKeys, setResetKeys] = useState<Record<string, number>>({
    attachment: 0,
  });

  const [selectedItem, setSelectedItem] = useState<string | null | any>(null);
  const [expandedItems, setExpandedItems] = useState<{
    [key: string]: boolean;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const checkConditionInternalLR = (item: string) => {
    switch (item) {
      case "FGT-01":
      case "FGT-02":
      case "FGT-04":
      case "FGT-08":
      case "FGT-14":
      case "FGT-13":
      case "FGT-13+14":
      case "FGT-28":
      // case "FGT-30":
      case "FGT-30A":
      case "FGT-30B":
      case "FGT-64":
      case "FGT-68":
      case "FGT-75":
      case "GE-29(canvas)":
      case "GE-29(water)":
      case "GE-29(pH8)":
      case "FT-07":
      case "GE-63":
      case "GE-63(single)":
      case "GE-63(10X/300X)":
        return true;
      default:
        return false;
    }
  };

  const checkConditionOfficialLR = (item: string) => {
    switch (item) {
      case "FGT-01":
      case "FGT-08":
      case "FGT-14":
      case "FGT-04":
      case "FGT-28":
      // case "FGT-30":
      case "FGT-30A":
      case "FGT-30B":
      case "GE-29(canvas)":
      case "GE-29(water)":
      case "GE-29(pH8)":
      case "FT-07":
      case "GE-63":
      case "GE-63(single)":
      case "GE-63(10X/300X)":
        return true;
      default:
        return false;
    }
  };

  const checkConditionPassFirst = (item: string) => {
    switch (item) {
      case "FGT-01":
      case "FGT-02":
      case "FGT-04":
      case "FGT-08":
      case "FGT-14":
      case "FGT-13+14":
      case "FGT-13":
      case "FGT-28":
      // case "FGT-30":
      case "FGT-30A":
      case "FGT-30B":
      case "FGT-64":
      case "FGT-68":
      case "FGT-75":
      case "GE-29(canvas)":
      case "GE-29(water)":
      case "GE-29(pH8)":
      case "FT-07":
      case "GE-63":
      case "GE-63(single)":
      case "GE-63(10X/300X)":
        return true;
      default:
        return false;
    }
  };

  const checkConditionCMARiskyListFactoryDisclaimer = (item: string) => {
    switch (item) {
      case "Abrasion resistance of outsole":
      case "Abrasion resistance of outsoles":
      case "Adhesion strength between outsole and mid-outsole":
      case "Bonding strength of outsole and mid-outsole":
      case "Bonding strength of upper-sole":
      case "Color fastness of lining and insole to rubbing":
      case "Colour fastness to rubbing for lining and insock lining":
      case "Flex Resistance of Whole Rubber Shoes":
      case "Flexing resistance":
      case "Flexing resistance of completed shoes":
      case "Folding resistance of shoes":
      case "Hardness of outsole":
      case "No marking":
      case "Peeling strength":
      case "Pull-out force of upper eyelet":
      case "Rubbing fastness for lining and sockliner":
        return true;
      default:
        return false;
    }
  };

  useEffect(() => {
    if (getNameColumn === "FD_Decision") {
      if (registerTestData.Delivery_Status !== "Completed") {
        setGetNameColumn("");
        Toast.fire({
          icon: "error",
          title: "Not yet completed",
        });
      } else {
        if (
          registerTestData.Failed_Item &&
          registerTestData.Case_Status !== "Decided"
        ) {
          checkFDDecision(registerTestData);
        } else {
          setGetNameColumn("");
          Toast.fire({
            icon: "error",
            title: "There are no fail item data!",
          });
        }
      }
    }
  }, [getNameColumn, registerTestData]);

  useEffect(() => {
    if (!openModalTestType) {
      const updatedKeys: Record<string, number> = {};
      const fileFields = Object.keys(resetKeys);

      fileFields.forEach((field) => {
        updatedKeys[field] = 0;
      });
      setResetKeys(updatedKeys);
      setGetNameColumn("");
    } else {
      const updatedKeys: Record<string, number> = {};
      const fileFields = Object.keys(resetKeys);

      fileFields.forEach((field) => {
        updatedKeys[field] = resetKeys[field] + 1;
      });
      setResetKeys(updatedKeys);
    }
  }, [openModalTestType]);

  const checkFDDecision = async (registerTestData: IRegisterTest) => {
    try {
      const response = await RegisterTestApi.checkFDDecision(registerTestData);
      if (response.data.data.length !== 0) {
        setValidationErrors({});
        setCheckDisplayFormRetest(false);
        setCheckDisplayFormPassFirst(false);
        setCheckDisplayFormInternalLR(false);
        setCheckDisplayFormOfficialLR(false);
        setCheckDisplayFormFactoryDisclaimer(false);
        setCheckDisplayFormCMARiskyList(false);
        setCheckDisplayFormRetestNextStage(false);
        const transferData = response.data.data.map((item: any) => ({
          methodName: item,
          status: false,
          display: true,
          internalLR: checkConditionInternalLR(item),
          officalLR: checkConditionOfficialLR(item),
          passFirst: checkConditionPassFirst(item),
          cma: checkConditionCMARiskyListFactoryDisclaimer(item),
        }));

        const data = [
          {
            name: "Retest",
            state: "retest-child",
            decision: [
              { name: "Retest", comment_retest: "", methodList: transferData },
              {
                name: "Retest in next stage",
                stage: "",
                attachment: "",
                comment: "",
                methodList: transferData,
              },
              {
                name: "Pass First",
                comment_retest: "",
                methodList: transferData,
              },
            ],
          },
          {
            name: "Special release",
            state: "special-release-child",
            decision: [
              {
                name: "Internal LR",
                comment_internal_lr: "",
                methodList: transferData,
              },
              {
                name: "Official LR",
                comment_official_lr: "",
                methodList: transferData,
              },
              {
                name: "CMA Risky List",
                methodList: transferData,
                comment_cma_risky_list: "",
              },
              {
                name: "Factory Disclaimer",
                methodList: transferData,
                comment_factory_disclaimer: "",
              },
            ],
          },
        ];

        // console.log(data);

        setFailItemData(data as any);
        setOpenModalTestType(!openModalTestType);
      } else {
        setOpenModalTestType(false);
      }
    } catch (error: any) {
      console.log(error);
    }
  };

  const toggleExpand = (name: string, isChild: boolean = false) => {
    if (selectedItem === name) {
      setSelectedItem(null);
      setExpandedItems((prev) => ({ ...prev, [name]: false }));
    } else {
      if (!isChild) {
        setExpandedItems((prev) => {
          return {
            ...prev,
            [selectedItem]: false,
            [name]: true,
          };
        });
        setSelectedItem(name);
      } else {
        setExpandedItems((prev) => ({
          ...prev,
          [name]: !prev[name],
        }));
      }
    }
  };

  const onChangeMethodName = (
    FD_Decision_Name: string,
    Decision_Child: string,
    Method_Name: string,
    e: any
  ) => {
    const checked = e.target.checked;
    let updatedData;

    if (checked) {
      updatedData = failItemData.map((item: any) => {
        if (item.name === FD_Decision_Name) {
          return {
            ...item,
            decision: item.decision.map((itemDecision: any) => {
              if (itemDecision.name === Decision_Child) {
                return {
                  ...itemDecision,
                  methodList: itemDecision.methodList.map((methodItem: any) => {
                    if (methodItem.methodName === Method_Name) {
                      return {
                        ...methodItem,
                        status: checked,
                        display: checked,
                      };
                    }
                    return methodItem;
                  }),
                };
              }
              return {
                ...itemDecision,
                methodList: itemDecision.methodList.map((methodItem: any) => {
                  if (methodItem.methodName === Method_Name) {
                    return {
                      ...methodItem,
                      status: false,
                      display: false,
                    };
                  }
                  return methodItem;
                }),
              };
            }),
          };
        } else {
          return {
            ...item,
            decision: item.decision.map((itemDecision: any) => {
              return {
                ...itemDecision,
                methodList: itemDecision.methodList.map((methodItem: any) => {
                  if (methodItem.methodName === Method_Name) {
                    return {
                      ...methodItem,
                      status: false,
                      display: false,
                    };
                  }
                  return methodItem;
                }),
              };
            }),
          };
        }
        // return item; // return unchanged item if not matching
      });
    } else {
      updatedData = failItemData.map((item: any) => {
        if (item.name === FD_Decision_Name) {
          return {
            ...item,
            decision: item.decision.map((itemDecision: any) => {
              if (itemDecision.name === Decision_Child) {
                return {
                  ...itemDecision,
                  methodList: itemDecision.methodList.map((methodItem: any) => {
                    if (methodItem.methodName === Method_Name) {
                      return {
                        ...methodItem,
                        status: false,
                        display: true,
                      };
                    }
                    return methodItem;
                  }),
                };
              }
              return {
                ...itemDecision,
                methodList: itemDecision.methodList.map((methodItem: any) => {
                  if (methodItem.methodName === Method_Name) {
                    return {
                      ...methodItem,
                      status: false,
                      display: true,
                    };
                  }
                  return methodItem;
                }),
              };
            }),
          };
        } else {
          return {
            ...item,
            decision: item.decision.map((itemDecision: any) => {
              return {
                ...itemDecision,
                methodList: itemDecision.methodList.map((methodItem: any) => {
                  if (methodItem.methodName === Method_Name) {
                    return {
                      ...methodItem,
                      status: false,
                      display: true,
                    };
                  }
                  return methodItem;
                }),
              };
            }),
          };
        }
        // return item;
      });
    }

    // console.log(updatedData);

    //Check Retest in next stage
    let countRetest = 0;
    let countPassFirst = 0;
    let countInternalLR = 0;
    let countOfficialLR = 0;
    let countRetestInTextStage = 0;
    let countFactoryDisclaimer = 0;
    let countCMARiskyList = 0;

    updatedData.map((item: any) => {
      if (item.name === "Retest") {
        item.decision.map((itemDecision: any) => {
          if (itemDecision.name === "Retest in next stage") {
            itemDecision.methodList.map((itemMethod: any) => {
              if (itemMethod.status) {
                countRetestInTextStage++;
              }
            });
          }

          if (itemDecision.name === "Retest") {
            itemDecision.methodList.map((itemMethod: any) => {
              if (itemMethod.status) {
                countRetest++;
              }
            });
          }

          if (itemDecision.name === "Pass First") {
            itemDecision.methodList.map((itemMethod: any) => {
              if (itemMethod.status) {
                countPassFirst++;
              }
            });
          }
        });
      }

      if (item.name === "Special release") {
        item.decision.map((itemDecision: any) => {
          if (itemDecision.name === "Internal LR") {
            itemDecision.methodList.map((itemMethod: any) => {
              if (itemMethod.status) {
                countInternalLR++;
              }
            });
          }

          if (itemDecision.name === "Official LR") {
            itemDecision.methodList.map((itemMethod: any) => {
              if (itemMethod.status) {
                countOfficialLR++;
              }
            });
          }

          if (itemDecision.name === "Factory Disclaimer") {
            itemDecision.methodList.map((itemMethod: any) => {
              if (itemMethod.status) {
                countFactoryDisclaimer++;
              }
            });
          }

          if (itemDecision.name === "CMA Risky List") {
            itemDecision.methodList.map((itemMethod: any) => {
              if (itemMethod.status) {
                countCMARiskyList++;
              }
            });
          }
        });
      }
    });

    setCheckDisplayFormRetest(countRetest > 0 ? true : false);
    setCheckDisplayFormPassFirst(countPassFirst > 0 ? true : false);
    setCheckDisplayFormInternalLR(countInternalLR > 0 ? true : false);
    setCheckDisplayFormOfficialLR(countOfficialLR > 0 ? true : false);
    setCheckDisplayFormFactoryDisclaimer(
      countFactoryDisclaimer > 0 ? true : false
    );
    setCheckDisplayFormCMARiskyList(
      countCMARiskyList > 0 ? true : false
    );

    setCheckDisplayFormRetestNextStage(
      countRetestInTextStage > 0 ? true : false
    );

    if (countRetestInTextStage === 0) {
      setAttachmentFile(null);
    }
    setFailItemData(updatedData as any);
  };

  const onChangeStageRetestInNextStage = (
    FD_Decision_Name: string,
    Decision_Child: string,
    e: any
  ) => {
    const stage = e.target.value;

    const updatedStageData = failItemData.map((item: any) => {
      if (item.name === FD_Decision_Name) {
        return {
          ...item,
          decision: item.decision.map((itemDecision: any) => {
            if (itemDecision.name === Decision_Child) {
              return { ...itemDecision, stage: stage };
            }
            return itemDecision;
          }),
        };
      }
      return item;
    });

    if (stage !== "") {
      setValidationErrors((prev: any) => ({
        ...prev,
        stage: undefined,
      }));
    }

    setFailItemData(updatedStageData);
  };

  const onChangeFDCommentRetest = (
    FD_Decision_Name: string,
    Decision_Child: string,
    e: any
  ) => {
    const comment = e.target.value;
    const updatedStageData = failItemData.map((item: any) => {
      if (item.name === FD_Decision_Name) {
        return {
          ...item,
          decision: item.decision.map((itemDecision: any) => {
            if (itemDecision.name === Decision_Child) {
              return { ...itemDecision, comment_retest: comment };
            }
            return itemDecision;
          }),
        };
      }
      return item;
    });

    if (comment !== "") {
      setValidationErrors((prev: any) => ({
        ...prev,
        comment_retest: undefined,
      }));
    }
    setFailItemData(updatedStageData);
  };

  const onChangeFDCommentPassFirst = (
    FD_Decision_Name: string,
    Decision_Child: string,
    e: any
  ) => {
    const comment = e.target.value;
    if (!checkDisplayFormRetest) {
      const updatedStageData = failItemData.map((item: any) => {
        if (item.name === FD_Decision_Name) {
          return {
            ...item,
            decision: item.decision.map((itemDecision: any) => {
              if (itemDecision.name === Decision_Child) {
                return { ...itemDecision, comment_retest: comment };
              }
              return itemDecision;
            }),
          };
        }
        return item;
      });

      if (comment !== "") {
        setValidationErrors((prev: any) => ({
          ...prev,
          comment_retest: undefined,
        }));
      }
      setFailItemData(updatedStageData);
    }
  };

  const onChangeFDCommentRetestInNextStage = (
    FD_Decision_Name: string,
    Decision_Child: string,
    e: any
  ) => {
    const comment = e.target.value;

    const updatedStageData = failItemData.map((item: any) => {
      if (item.name === FD_Decision_Name) {
        return {
          ...item,
          decision: item.decision.map((itemDecision: any) => {
            if (itemDecision.name === Decision_Child) {
              return { ...itemDecision, comment: comment };
            }
            return itemDecision;
          }),
        };
      }
      return item;
    });

    if (comment !== "") {
      setValidationErrors((prev: any) => ({
        ...prev,
        comment: undefined,
      }));
    }

    setFailItemData(updatedStageData);
  };

  // const onChangeFDCommentInternalLR = (
  //   FD_Decision_Name: string,
  //   Decision_Child: string,
  //   e: any
  // ) => {
  //   const comment = e.target.value;

  //   const updatedStageData = failItemData.map((item: any) => {
  //     if (item.name === FD_Decision_Name) {
  //       return {
  //         ...item,
  //         decision: item.decision.map((itemDecision: any) => {
  //           if (itemDecision.name === Decision_Child) {
  //             return { ...itemDecision, comment_internal_lr: comment };
  //           }
  //           return itemDecision;
  //         }),
  //       };
  //     }
  //     return item;
  //   });

  //   if (comment !== "") {
  //     setValidationErrors((prev: any) => ({
  //       ...prev,
  //       comment_internal_lr: undefined,
  //     }));
  //   }
  //   setFailItemData(updatedStageData);
  // };

  // const onChangeFDCommentOfficialLR = (
  //   FD_Decision_Name: string,
  //   Decision_Child: string,
  //   e: any
  // ) => {
  //   const comment = e.target.value;

  //   const updatedStageData = failItemData.map((item: any) => {
  //     if (item.name === FD_Decision_Name) {
  //       return {
  //         ...item,
  //         decision: item.decision.map((itemDecision: any) => {
  //           if (itemDecision.name === Decision_Child) {
  //             return { ...itemDecision, comment_official_lr: comment };
  //           }
  //           return itemDecision;
  //         }),
  //       };
  //     }
  //     return item;
  //   });

  //   if (comment !== "") {
  //     setValidationErrors((prev: any) => ({
  //       ...prev,
  //       comment_official_lr: undefined,
  //     }));
  //   }
  //   setFailItemData(updatedStageData);
  // };

  const onChangeFDCommentFactoryDisclaimer = (
    FD_Decision_Name: string,
    Decision_Child: string,
    e: any
  ) => {
    const comment = e.target.value;

    const updatedStageData = failItemData.map((item: any) => {
      if (item.name === FD_Decision_Name) {
        return {
          ...item,
          decision: item.decision.map((itemDecision: any) => {
            if (itemDecision.name === Decision_Child) {
              return { ...itemDecision, comment_factory_disclaimer: comment };
            }
            return itemDecision;
          }),
        };
      }
      return item;
    });

    if (comment !== "") {
      setValidationErrors((prev: any) => ({
        ...prev,
        comment_factory_disclaimer: undefined,
      }));
    }
    setFailItemData(updatedStageData);
  };

  const onChangeFDCommentCMARiskyList = (
    FD_Decision_Name: string,
    Decision_Child: string,
    e: any
  ) => {
    const comment = e.target.value;

    const updatedStageData = failItemData.map((item: any) => {
      if (item.name === FD_Decision_Name) {
        return {
          ...item,
          decision: item.decision.map((itemDecision: any) => {
            if (itemDecision.name === Decision_Child) {
              return { ...itemDecision, comment_cma_risky_list: comment };
            }
            return itemDecision;
          }),
        };
      }
      return item;
    });

    if (comment !== "") {
      setValidationErrors((prev: any) => ({
        ...prev,
        comment_cma_risky_list: undefined,
      }));
    }
    setFailItemData(updatedStageData);
  };

  // const onChangeAttachment = (
  //   FD_Decision_Name: string,
  //   Decision_Child: string,
  //   e: React.ChangeEvent<HTMLInputElement>
  // ) => {
  //   const file = e.target.files?.[0];
  //   if (file) {
  //     const parts = file.name.split(".");
  //     const checkFile = parts[parts.length - 1];

  //     if (["pdf", "jpg", "jpeg", "png"].includes(checkFile)) {
  //       const updatedStageData = failItemData.map((item: any) => {
  //         if (item.name === FD_Decision_Name) {
  //           return {
  //             ...item,
  //             decision: item.decision.map((itemDecision: any) => {
  //               if (itemDecision.name === Decision_Child) {
  //                 setAttachmentFile(file);
  //                 return { ...itemDecision, attachment: file };
  //               }
  //               return itemDecision;
  //             }),
  //           };
  //         }
  //         return item;
  //       });

  //       if (file) {
  //         setValidationErrors((prev: any) => ({
  //           ...prev,
  //           attachment: undefined,
  //         }));
  //       }

  //       setFailItemData(updatedStageData);
  //     } else {
  //       return Toast.fire({
  //         icon: "error",
  //         title: "Please upload a file!",
  //       });
  //     }
  //   }
  // };

  const validateTest = () => {
    const errors: IValidationErrors = {} as any;

    failItemData[0]["decision"].map((item: any) => {
      if (item.name === "Retest" && checkDisplayFormRetest) {
        if (!item.comment_retest) {
          errors.comment_retest = "FD Comment is required.";
        }
      }

      if (
        item.name === "Pass First" &&
        checkDisplayFormPassFirst &&
        !checkDisplayFormRetest
      ) {
        if (!item.comment_retest) {
          errors.comment_retest = "FD Comment is required.";
        }
      }

      if (
        item.name === "Retest in next stage" &&
        checkDisplayFormRetestNextStage
      ) {
        if (!item.stage) {
          errors.stage = "Stage is required.";
        }

        if (!item.comment) {
          errors.comment = "FD Comment is required.";
        }

        // if (!item.attachment) {
        //   errors.attachment = "Attachment is required.";
        // }
      }
    });

    failItemData[1]["decision"].map((item: any) => {
      // if (item.name === "Internal LR" && checkDisplayFormInternalLR) {
      //   if (!item.comment_internal_lr) {
      //     errors.comment_internal_lr = "FD Comment is required.";
      //   }
      // }

      // if (item.name === "Official LR" && checkDisplayFormOfficialLR) {
      //   if (!item.comment_official_lr) {
      //     errors.comment_official_lr = "FD Comment is required.";
      //   }
      // }

      if (
        item.name === "Factory Disclaimer" &&
        checkDisplayFormFactoryDisclaimer
      ) {
        if (!item.comment_factory_disclaimer) {
          errors.comment_factory_disclaimer = "FD Comment is required.";
        }
      }

      if (
        item.name === "CMA Risky List" &&
        checkDisplayFormCMARiskyList
      ) {
        if (!item.comment_cma_risky_list) {
          errors.comment_cma_risky_list = "FD Comment is required.";
        }
      }

    });

    return errors;
  };

  const onSave = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const errors = validateTest();
      if (
        Object.keys(errors).length > 0 &&
        (checkDisplayFormRetest ||
          checkDisplayFormPassFirst ||
          checkDisplayFormRetestNextStage ||
          checkDisplayFormOfficialLR ||
          checkDisplayFormInternalLR ||
          checkDisplayFormFactoryDisclaimer ||
          checkDisplayFormCMARiskyList)
      ) {
        setValidationErrors(errors);
        return;
      }

      let count = 0;
      failItemData.map((item: any) => {
        item.decision.map((itemDecision: any) => {
          itemDecision.methodList.map((itemMethod: any) => {
            if (itemMethod.status === true) {
              count++;
            }
          });
        });
      });

      if (failItemData[0]["decision"][0]["methodList"].length !== count) {
        return Toast.fire({
          icon: "error",
          title: "Please choose all methods",
        });
      }

      if (failItemData[0]["decision"][0]["methodList"].length !== count) {
        Toast.fire({
          icon: "error",
          title: "Please choose all methods",
        });
        return;
      }

      let response;

      if (registerTestData.Form_Type === "FGT") {
        response = await RegisterTestApi.addFDDecisionFGT(
          attachmentFile,
          {
            registerTestData: registerTestData,
            FD_Desicion: failItemData,
          }
        );
      } else if (registerTestData.Form_Type === "CMA") {
        response = await RegisterTestApi.addFDDecisionCMA(
          attachmentFile,
          {
            registerTestData: registerTestData,
            FD_Desicion: failItemData,
          }
        );
      } else {
        response = await RegisterTestApi.addFDDecisionCT09(
          attachmentFile,
          {
            registerTestData: registerTestData,
            FD_Desicion: failItemData,
          }
        );
      }

      if (response?.data?.status === 200) {
        Toast.fire({
          icon: "success",
          title: response.data.message,
        });
        setRefreshKey((oldKey: any) => oldKey + 1);
        setOpenModalTestType(!openModalTestType);
      } else {
        Toast.fire({
          icon: "error",
          title: response?.data?.message || "Error",
        });
      }
    } catch (error: any) {
      console.log(error);
      Toast.fire({
        icon: "error",
        title: "Server error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <>
      <form encType="multipart/form-data">
        <Modal
          alignModel="center"
          openModal={openModalTestType}
          setOpenModal={setOpenModalTestType}
          style={{ width: "800px" }}
        >
          <ModalHeader setOpenModal={setOpenModalTestType}>
            FD Decision
          </ModalHeader>
          <ModalBody>
            {failItemData.map((item: any, index: number) => (
              <div key={index}>
                <div
                  onClick={() => toggleExpand(item.state)}
                  className="flex flex-row gap-2 text-[13px] text-[#303030] items-center cursor-pointer justify-between mb-2 font-bold"
                >
                  {item.name}
                  {expandedItems[item.state] ? (
                    <MdKeyboardArrowDown />
                  ) : (
                    <MdKeyboardArrowRight />
                  )}
                </div>
                {expandedItems[item.state] && (
                  <div style={{ padding: "0 20px" }}>
                    {item.decision.map(
                      (decisionItem: any, decisionIndex: number) => (
                        <div key={decisionIndex}>
                          <div
                            onClick={() =>
                              toggleExpand(decisionItem.name, true)
                            }
                            className="flex flex-row gap-2 text-[13px] items-center cursor-pointer justify-between mb-2 font-bold"
                          >
                            {decisionItem.name}
                            {expandedItems[decisionItem.name] ? (
                              <MdKeyboardArrowDown />
                            ) : (
                              <MdKeyboardArrowRight />
                            )}
                          </div>
                          {expandedItems[decisionItem.name] && (
                            <div style={{ paddingLeft: "20px" }}>
                              {decisionItem.methodList.map(
                                (methodItem: any, methodIndex: number) => (
                                  <div
                                    key={methodIndex}
                                    className="flex flex-col gap-2 items-left"
                                  >
                                    {["Retest", "Retest in next stage",].includes(decisionItem.name) &&
                                      methodItem.display && (
                                        <>
                                          <div className="flex flex-row mb-2">
                                            <input
                                              type="checkbox"
                                              value={methodItem.status}
                                              checked={methodItem.status}
                                              onChange={(e: any) =>
                                                onChangeMethodName(
                                                  item.name,
                                                  decisionItem.name,
                                                  methodItem.methodName,
                                                  e
                                                )
                                              }
                                              className="appearance-none checked:bg-blue-600 checked:border-transparent w-[20px] h-[20px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block mr-2 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            />
                                            {methodItem.methodName}
                                          </div>
                                        </>
                                      )}
                                    {["Pass First"].includes(
                                      decisionItem.name
                                    ) &&
                                      methodItem.display &&
                                      methodItem.passFirst && (
                                        <>
                                          <div className="flex flex-row mb-2">
                                            <input
                                              type="checkbox"
                                              value={methodItem.status}
                                              checked={methodItem.status}
                                              onChange={(e: any) =>
                                                onChangeMethodName(
                                                  item.name,
                                                  decisionItem.name,
                                                  methodItem.methodName,
                                                  e
                                                )
                                              }
                                              className="appearance-none checked:bg-blue-600 checked:border-transparent w-[20px] h-[20px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block mr-2 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            />
                                            {methodItem.methodName}
                                          </div>
                                        </>
                                      )}
                                  </div>
                                )
                              )}

                              <div
                                className={`${"Retest" === decisionItem.name &&
                                  checkDisplayFormRetest
                                  ? "block"
                                  : "hidden"
                                  }`}
                              >
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="col-span-2 mb-2">
                                    <TextArea
                                      label="FD Comment"
                                      name="FD_Comment_Retest"
                                      rows={2}
                                      value={decisionItem.comment_retest}
                                      onChange={(e: any) =>
                                        onChangeFDCommentRetest(
                                          item.name,
                                          decisionItem.name,
                                          e
                                        )
                                      }
                                      helperText={
                                        validationErrors.comment_retest && (
                                          <p className="text-red-500 text-sm">
                                            {"Please enter a comment!"}
                                          </p>
                                        )
                                      }
                                    />
                                  </div>
                                </div>
                              </div>

                              <div
                                className={`${"Pass First" === decisionItem.name &&
                                  !checkDisplayFormRetest &&
                                  checkDisplayFormPassFirst
                                  ? "block"
                                  : "hidden"
                                  }`}
                              >
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="col-span-2 mb-2">
                                    <TextArea
                                      label="FD Comment"
                                      name="FD_Comment_Pass_First"
                                      rows={2}
                                      value={decisionItem.comment_retest}
                                      onChange={(e: any) =>
                                        onChangeFDCommentPassFirst(
                                          item.name,
                                          decisionItem.name,
                                          e
                                        )
                                      }
                                      helperText={
                                        validationErrors.comment_retest && (
                                          <p className="text-red-500 text-sm">
                                            {"Please enter a comment!"}
                                          </p>
                                        )
                                      }
                                    />
                                  </div>
                                </div>
                              </div>

                              <div
                                className={`${"Retest in next stage" ===
                                  decisionItem.name &&
                                  checkDisplayFormRetestNextStage
                                  ? "block"
                                  : "hidden"
                                  }`}
                              >
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <Select
                                      label={"Stage"}
                                      name="Stage"
                                      options={StageFDData}
                                      classNameLabel="mb-.5"
                                      value={decisionItem.stage}
                                      onChange={(e: any) =>
                                        onChangeStageRetestInNextStage(
                                          item.name,
                                          decisionItem.name,
                                          e
                                        )
                                      }
                                      helperText={
                                        validationErrors.stage && (
                                          <p className="text-red-500 text-sm">
                                            {"Please enter a stage!"}
                                          </p>
                                        )
                                      }
                                    />
                                  </div>
                                  {/* <div>
                                    <UploadFile
                                      label="Attachment"
                                      name="Attachment"
                                      onChange={(e) =>
                                        onChangeAttachment(
                                          item.name,
                                          decisionItem.name,
                                          e
                                        )
                                      }
                                      value={decisionItem.attachment}
                                      helperText={
                                        validationErrors.attachment && (
                                          <p className="text-red-500 text-sm">
                                            Please enter an attachment!
                                          </p>
                                        )
                                      }
                                      resetKey={
                                        openModalTestType
                                          ? undefined
                                          : resetKeys.attachment
                                      }
                                    />
                                  </div> */}
                                  <div className="col-span-2">
                                    <TextArea
                                      label="FD Comment"
                                      name="FD_Comment"
                                      rows={2}
                                      value={decisionItem.comment}
                                      onChange={(e: any) =>
                                        onChangeFDCommentRetestInNextStage(
                                          item.name,
                                          decisionItem.name,
                                          e
                                        )
                                      }
                                      helperText={
                                        validationErrors.comment && (
                                          <p className="text-red-500 text-sm">
                                            {"Please enter a comment!"}
                                          </p>
                                        )
                                      }
                                    />
                                  </div>
                                </div>
                              </div>

                              {decisionItem.methodList.map(
                                (methodItem: any, methodIndex: number) => (
                                  <div
                                    key={methodIndex}
                                    className="flex flex-col gap-2 items-left"
                                  >
                                    {["Internal LR"].includes(
                                      decisionItem.name
                                    ) &&
                                      methodItem.display &&
                                      methodItem.internalLR && (
                                        <>
                                          <div className="flex flex-row mb-2">
                                            <input
                                              type="checkbox"
                                              value={methodItem.status}
                                              checked={methodItem.status}
                                              onChange={(e: any) =>
                                                onChangeMethodName(
                                                  item.name,
                                                  decisionItem.name,
                                                  methodItem.methodName,
                                                  e
                                                )
                                              }
                                              className="appearance-none checked:bg-blue-600 checked:border-transparent w-[20px] h-[20px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block mr-2 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            />
                                            {methodItem.methodName}
                                          </div>
                                        </>
                                      )}

                                    {["Official LR"].includes(
                                      decisionItem.name
                                    ) &&
                                      methodItem.display &&
                                      methodItem.officalLR && (
                                        <>
                                          <div className="flex flex-row mb-2">
                                            <input
                                              type="checkbox"
                                              value={methodItem.status}
                                              checked={methodItem.status}
                                              onChange={(e: any) =>
                                                onChangeMethodName(
                                                  item.name,
                                                  decisionItem.name,
                                                  methodItem.methodName,
                                                  e
                                                )
                                              }
                                              className="appearance-none checked:bg-blue-600 checked:border-transparent w-[20px] h-[20px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block mr-2 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            />
                                            {methodItem.methodName}
                                          </div>
                                        </>
                                      )}

                                    {["CMA Risky List"].includes(
                                      decisionItem.name
                                    ) &&
                                      methodItem.display &&
                                      methodItem.cma && (
                                        <>
                                          <div className="flex flex-row mb-2">
                                            <input
                                              type="checkbox"
                                              value={methodItem.status}
                                              checked={methodItem.status}
                                              onChange={(e: any) =>
                                                onChangeMethodName(
                                                  item.name,
                                                  decisionItem.name,
                                                  methodItem.methodName,
                                                  e
                                                )
                                              }
                                              className="appearance-none checked:bg-blue-600 checked:border-transparent w-[20px] h-[20px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block mr-2 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            />
                                            {methodItem.methodName}
                                          </div>
                                        </>
                                      )}

                                    {["Factory Disclaimer"].includes(
                                      decisionItem.name
                                    ) &&
                                      methodItem.display &&
                                      !methodItem.cma && (
                                        <>
                                          <div className="flex flex-row mb-2">
                                            <input
                                              type="checkbox"
                                              value={methodItem.status}
                                              checked={methodItem.status}
                                              onChange={(e: any) =>
                                                onChangeMethodName(
                                                  item.name,
                                                  decisionItem.name,
                                                  methodItem.methodName,
                                                  e
                                                )
                                              }
                                              className="appearance-none checked:bg-blue-600 checked:border-transparent w-[20px] h-[20px] bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block mr-2 dark:bg-[#1a2035] dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            />
                                            {methodItem.methodName}
                                          </div>
                                        </>
                                      )}
                                  </div>
                                )
                              )}

                              {/* <div
                                className={`${"Internal LR" === decisionItem.name &&
                                  checkDisplayFormInternalLR
                                  ? "block"
                                  : "hidden"
                                  }`}
                              >
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="col-span-2 mb-2">
                                    <TextArea
                                      label="FD Comment"
                                      name="FD_Comment_Internal_LR"
                                      rows={2}
                                      value={decisionItem.comment_internal_lr}
                                      onChange={(e: any) =>
                                        onChangeFDCommentInternalLR(
                                          item.name,
                                          decisionItem.name,
                                          e
                                        )
                                      }
                                      helperText={
                                        validationErrors.comment_internal_lr && (
                                          <p className="text-red-500 text-sm">
                                            {"Please enter a comment!"}
                                          </p>
                                        )
                                      }
                                    />
                                  </div>
                                </div>
                              </div>

                              <div
                                className={`${"Official LR" === decisionItem.name &&
                                  checkDisplayFormOfficialLR
                                  ? "block"
                                  : "hidden"
                                  }`}
                              >
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="col-span-2 mb-2">
                                    <TextArea
                                      label="FD Comment"
                                      name="FD_Comment_Official_LR"
                                      rows={2}
                                      value={decisionItem.comment_official_lr}
                                      onChange={(e: any) =>
                                        onChangeFDCommentOfficialLR(
                                          item.name,
                                          decisionItem.name,
                                          e
                                        )
                                      }
                                      helperText={
                                        validationErrors.comment_official_lr && (
                                          <p className="text-red-500 text-sm">
                                            {"Please enter a comment!"}
                                          </p>
                                        )
                                      }
                                    />
                                  </div>
                                </div>
                              </div> */}

                              <div
                                className={`${"Factory Disclaimer" === decisionItem.name &&
                                  checkDisplayFormFactoryDisclaimer
                                  ? "block"
                                  : "hidden"
                                  }`}
                              >
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="col-span-2 mb-2">
                                    <TextArea
                                      label="FD Comment"
                                      name="FD_Comment_Factory_Disclaimer"
                                      rows={2}
                                      value={
                                        decisionItem.comment_factory_disclaimer
                                      }
                                      onChange={(e: any) =>
                                        onChangeFDCommentFactoryDisclaimer(
                                          item.name,
                                          decisionItem.name,
                                          e
                                        )
                                      }
                                      helperText={
                                        validationErrors.comment_factory_disclaimer && (
                                          <p className="text-red-500 text-sm">
                                            {"Please enter a comment!"}
                                          </p>
                                        )
                                      }
                                    />
                                  </div>
                                </div>
                              </div>

                              <div
                                className={`${"CMA Risky List" === decisionItem.name &&
                                  checkDisplayFormCMARiskyList
                                  ? "block"
                                  : "hidden"
                                  }`}
                              >
                                <div className="grid grid-cols-2 gap-2">
                                  <div className="col-span-2 mb-2">
                                    <TextArea
                                      label="FD Comment"
                                      name="FD_Comment_CMA_Risky_List"
                                      rows={2}
                                      value={
                                        decisionItem.comment_cma_risky_list
                                      }
                                      onChange={(e: any) =>
                                        onChangeFDCommentCMARiskyList(
                                          item.name,
                                          decisionItem.name,
                                          e
                                        )
                                      }
                                      helperText={
                                        validationErrors.comment_cma_risky_list && (
                                          <p className="text-red-500 text-sm">
                                            {"Please enter a comment!"}
                                          </p>
                                        )
                                      }
                                    />
                                  </div>
                                </div>
                              </div>

                            </div>
                          )}
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
          </ModalBody>
          <div className="flex gap-2 justify-end items-center px-4 pt-4 pb-2 md:p-5 border-t border-gray-200 rounded-b dark:border-gray-600">
            <Button
              label={isSubmitting ? "Save..." : "Save"}
              type="button"
              className="text-white bg-gradient-to-r from-blue-600 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-[10px] px-3 py-2.5 text-center me-2 mb-2"
              onClick={onSave}
              disable={isSubmitting}
            />
          </div>
        </Modal>
      </form>
    </>
  );
};

export default FD_Desicion;

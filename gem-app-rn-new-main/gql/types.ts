export default {
    "scalars": [
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        16,
        17,
        18,
        19,
        20,
        21,
        22,
        23,
        24,
        25,
        26,
        27,
        28,
        29,
        30,
        32,
        33,
        34,
        36,
        37,
        38,
        39,
        40,
        41,
        42
    ],
    "types": {
        "AdvertFilePurpose": {},
        "AdvertSaleState": {},
        "AdvertisementType": {},
        "ApprovalState": {},
        "Boolean": {},
        "Float": {},
        "GemCertification": {},
        "GemClarity": {},
        "GemColor": {},
        "GemColorIntensity": {},
        "GemColorOvertone": {},
        "GemCut": {},
        "GemFlourescence": {},
        "GemForm": {},
        "GemOrigin": {},
        "GemPolish": {},
        "GemQuality": {},
        "GemShape": {},
        "GemSubGemType": {},
        "GemSymmetry": {},
        "GemType": {},
        "ID": {},
        "Int": {},
        "JewelleryCategory": {},
        "JewelleryGemStoneCaratWeight": {},
        "JewelleryGemStoneClarity": {},
        "JewelleryGemStoneCut": {},
        "JewelleryGemStoneType": {},
        "JewelleryMaterial": {},
        "JewelleryOccasion": {},
        "JewellerySize": {},
        "Mutation": {
            "acceptGemBid": [
                47,
                {
                    "advertId": [
                        40,
                        "String!"
                    ],
                    "bidId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "acceptGemOfferCounter": [
                47,
                {
                    "bidId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "acceptJewelleryBid": [
                53,
                {
                    "advertId": [
                        40,
                        "String!"
                    ],
                    "bidId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "acceptJewelleryOfferCounter": [
                53,
                {
                    "bidId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "addGemAdvertFile": [
                48,
                {
                    "advertId": [
                        40,
                        "String!"
                    ],
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "key": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        0,
                        "AdvertFilePurpose!"
                    ]
                }
            ],
            "addGemPostFile": [
                50,
                {
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "key": [
                        40,
                        "String!"
                    ],
                    "postId": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        32,
                        "PostFilePurpose!"
                    ]
                }
            ],
            "addJewelleryAdvertFile": [
                54,
                {
                    "advertId": [
                        40,
                        "String!"
                    ],
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "key": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        0,
                        "AdvertFilePurpose!"
                    ]
                }
            ],
            "addJewelleryPostFile": [
                56,
                {
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "key": [
                        40,
                        "String!"
                    ],
                    "postId": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        32,
                        "PostFilePurpose!"
                    ]
                }
            ],
            "addStoreFile": [
                60,
                {
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "key": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        39,
                        "StoreFilePurpose!"
                    ],
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "addUser": [
                62,
                {
                    "email": [
                        40,
                        "String!"
                    ],
                    "name": [
                        40,
                        "String!"
                    ]
                }
            ],
            "addUserFile": [
                63,
                {
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "key": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        41,
                        "UserFilePurpose!"
                    ]
                }
            ],
            "approveGemAdvert": [
                45,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "approveGemPost": [
                49,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "approveJewelleryAdvert": [
                51,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "approveJewelleryPost": [
                55,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "archiveGemAdvert": [
                45,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "archiveGemPost": [
                49,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "archiveJewelleryAdvert": [
                51,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "archiveJewelleryPost": [
                55,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "becomeASeller": [
                62
            ],
            "cancelBiddingForGem": [
                47,
                {
                    "threadId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "cancelBiddingForJewellery": [
                53,
                {
                    "threadId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "closeBiddingForGem": [
                47,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "closeBiddingForJewellery": [
                53,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "counterGemOffer": [
                46,
                {
                    "advertId": [
                        40,
                        "String!"
                    ],
                    "bidId": [
                        40,
                        "String!"
                    ],
                    "counter": [
                        5,
                        "Float!"
                    ],
                    "counterMessage": [
                        40
                    ]
                }
            ],
            "counterJewelleryOffer": [
                52,
                {
                    "advertId": [
                        40,
                        "String!"
                    ],
                    "bidId": [
                        40,
                        "String!"
                    ],
                    "counter": [
                        5,
                        "Float!"
                    ],
                    "counterMessage": [
                        40
                    ]
                }
            ],
            "createGemAdvert": [
                45,
                {
                    "advertisementType": [
                        2,
                        "AdvertisementType!"
                    ],
                    "bankTransfer": [
                        4,
                        "Boolean!"
                    ],
                    "caratWeight": [
                        40,
                        "String!"
                    ],
                    "cardPayment": [
                        4,
                        "Boolean!"
                    ],
                    "cashOnDelivery": [
                        4,
                        "Boolean!"
                    ],
                    "certification": [
                        6,
                        "GemCertification!"
                    ],
                    "clarity": [
                        7,
                        "GemClarity!"
                    ],
                    "color": [
                        8,
                        "GemColor!"
                    ],
                    "colorIntensity": [
                        9,
                        "GemColorIntensity!"
                    ],
                    "colorOvertone": [
                        10,
                        "GemColorOvertone!"
                    ],
                    "cut": [
                        11,
                        "GemCut!"
                    ],
                    "description": [
                        40,
                        "String!"
                    ],
                    "fluorescence": [
                        12,
                        "GemFlourescence!"
                    ],
                    "form": [
                        13,
                        "GemForm!"
                    ],
                    "location": [
                        40,
                        "String!"
                    ],
                    "maxPrice": [
                        5,
                        "Float!"
                    ],
                    "minPrice": [
                        5,
                        "Float!"
                    ],
                    "origin": [
                        40,
                        "String!"
                    ],
                    "polish": [
                        15,
                        "GemPolish!"
                    ],
                    "pricingType": [
                        34,
                        "PricingType!"
                    ],
                    "quality": [
                        16,
                        "GemQuality!"
                    ],
                    "shape": [
                        17,
                        "GemShape!"
                    ],
                    "stock": [
                        22,
                        "Int!"
                    ],
                    "storeId": [
                        40,
                        "String!"
                    ],
                    "subType": [
                        18,
                        "GemSubGemType!"
                    ],
                    "symmetry": [
                        19,
                        "GemSymmetry!"
                    ],
                    "title": [
                        40,
                        "String!"
                    ],
                    "treatment": [
                        40,
                        "String!"
                    ],
                    "type": [
                        20,
                        "GemType!"
                    ]
                }
            ],
            "createGemPost": [
                49,
                {
                    "content": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40,
                        "String!"
                    ]
                }
            ],
            "createJewelleryAdvert": [
                51,
                {
                    "advertisementType": [
                        2,
                        "AdvertisementType!"
                    ],
                    "bankTransfer": [
                        4,
                        "Boolean!"
                    ],
                    "cardPayment": [
                        4,
                        "Boolean!"
                    ],
                    "cashOnDelivery": [
                        4,
                        "Boolean!"
                    ],
                    "category": [
                        23,
                        "JewelleryCategory!"
                    ],
                    "description": [
                        40,
                        "String!"
                    ],
                    "gemStoneClarity": [
                        7,
                        "GemClarity!"
                    ],
                    "gemStoneCut": [
                        11,
                        "GemCut!"
                    ],
                    "gemStoneType": [
                        20,
                        "GemType!"
                    ],
                    "gemStoneWeight": [
                        40,
                        "String!"
                    ],
                    "location": [
                        40,
                        "String!"
                    ],
                    "material": [
                        28,
                        "JewelleryMaterial!"
                    ],
                    "maxPrice": [
                        5,
                        "Float!"
                    ],
                    "minPrice": [
                        5,
                        "Float!"
                    ],
                    "occasion": [
                        29,
                        "JewelleryOccasion!"
                    ],
                    "pricingType": [
                        34,
                        "PricingType!"
                    ],
                    "size": [
                        30,
                        "JewellerySize!"
                    ],
                    "stock": [
                        22,
                        "Int!"
                    ],
                    "storeId": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40,
                        "String!"
                    ]
                }
            ],
            "createJewelleryPost": [
                55,
                {
                    "content": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40,
                        "String!"
                    ]
                }
            ],
            "createReport": [
                57,
                {
                    "entityType": [
                        36,
                        "ReportEntityType!"
                    ],
                    "itemId": [
                        40,
                        "String!"
                    ],
                    "reason": [
                        40,
                        "String!"
                    ]
                }
            ],
            "createSellerReview": [
                58,
                {
                    "content": [
                        40,
                        "String!"
                    ],
                    "rating": [
                        22,
                        "Int!"
                    ],
                    "sellerId": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40,
                        "String!"
                    ]
                }
            ],
            "createStore": [
                59,
                {
                    "country": [
                        40,
                        "String!"
                    ],
                    "description": [
                        40
                    ],
                    "phone": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40,
                        "String!"
                    ]
                }
            ],
            "createStoreRating": [
                61,
                {
                    "content": [
                        40,
                        "String!"
                    ],
                    "rating": [
                        22,
                        "Int!"
                    ],
                    "storeId": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteGemAdvert": [
                45,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteGemAdvertFile": [
                48,
                {
                    "key": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteGemPost": [
                49,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteGemPostFile": [
                50,
                {
                    "key": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteJewelleryAdvert": [
                51,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteJewelleryAdvertFile": [
                54,
                {
                    "key": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteJewelleryPost": [
                55,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteJewelleryPostFile": [
                56,
                {
                    "key": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteReport": [
                57,
                {
                    "reportId": [
                        22,
                        "Int!"
                    ]
                }
            ],
            "deleteSellerReview": [
                58,
                {
                    "reviewId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteStore": [
                59,
                {
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteStoreFile": [
                60,
                {
                    "key": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteStoreRating": [
                61,
                {
                    "ratingId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "deleteUserFile": [
                63,
                {
                    "key": [
                        40,
                        "String!"
                    ]
                }
            ],
            "followStore": [
                44,
                {
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "getGemAdvertBiddingToken": [
                40,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "getJewelleryAdvertBiddingToken": [
                40,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "likeGemPost": [
                22,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "likeJewelleryPost": [
                22,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "publishGemAdvert": [
                45,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "publishGemPost": [
                49,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "publishJewelleryAdvert": [
                51,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "publishJewelleryPost": [
                55,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "rejectGemAdvert": [
                45,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "rejectGemPost": [
                49,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "rejectJewelleryAdvert": [
                51,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "rejectJewelleryPost": [
                55,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "sendOfferForGem": [
                46,
                {
                    "message": [
                        40,
                        "String!"
                    ],
                    "offer": [
                        5,
                        "Float!"
                    ],
                    "token": [
                        40,
                        "String!"
                    ]
                }
            ],
            "sendOfferForJewellery": [
                52,
                {
                    "message": [
                        40,
                        "String!"
                    ],
                    "offer": [
                        5,
                        "Float!"
                    ],
                    "token": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unarchiveGemAdvert": [
                45,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unarchiveGemPost": [
                49,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unarchiveJewelleryAdvert": [
                51,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unarchiveJewelleryPost": [
                55,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unfollowStore": [
                44,
                {
                    "sellerId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unlikeGemPost": [
                22,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unlikeJewelleryPost": [
                22,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unpublishGemAdvert": [
                45,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unpublishGemPost": [
                49,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unpublishJewelleryAdvert": [
                51,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "unpublishJewelleryPost": [
                55,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "updateGemAdvert": [
                45,
                {
                    "advertId": [
                        40,
                        "String!"
                    ],
                    "caratWeight": [
                        40,
                        "String!"
                    ],
                    "certification": [
                        6,
                        "GemCertification!"
                    ],
                    "clarity": [
                        7
                    ],
                    "color": [
                        8
                    ],
                    "cut": [
                        11
                    ],
                    "description": [
                        40
                    ],
                    "origin": [
                        40,
                        "String!"
                    ],
                    "price": [
                        5
                    ],
                    "quality": [
                        16
                    ],
                    "shape": [
                        17,
                        "GemShape!"
                    ],
                    "title": [
                        40
                    ],
                    "treatment": [
                        40,
                        "String!"
                    ],
                    "type": [
                        20
                    ]
                }
            ],
            "updateGemAdvertFile": [
                48,
                {
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "newKey": [
                        40,
                        "String!"
                    ],
                    "oldKey": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        0,
                        "AdvertFilePurpose!"
                    ]
                }
            ],
            "updateGemPost": [
                49,
                {
                    "content": [
                        40
                    ],
                    "postId": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40
                    ]
                }
            ],
            "updateGemPostFile": [
                50,
                {
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "newKey": [
                        40,
                        "String!"
                    ],
                    "oldKey": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        32,
                        "PostFilePurpose!"
                    ]
                }
            ],
            "updateJewelleryAdvert": [
                51,
                {
                    "advertId": [
                        40,
                        "String!"
                    ],
                    "category": [
                        23
                    ],
                    "description": [
                        40
                    ],
                    "gemStoneClarity": [
                        25
                    ],
                    "gemStoneCut": [
                        26
                    ],
                    "gemStoneType": [
                        27
                    ],
                    "gemStoneWeight": [
                        24
                    ],
                    "material": [
                        28
                    ],
                    "occasion": [
                        29
                    ],
                    "price": [
                        5
                    ],
                    "size": [
                        30
                    ],
                    "title": [
                        40
                    ]
                }
            ],
            "updateJewelleryAdvertFile": [
                54,
                {
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "newKey": [
                        40,
                        "String!"
                    ],
                    "oldKey": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        0,
                        "AdvertFilePurpose!"
                    ]
                }
            ],
            "updateJewelleryPost": [
                55,
                {
                    "content": [
                        40
                    ],
                    "postId": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40
                    ]
                }
            ],
            "updateJewelleryPostFile": [
                56,
                {
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "newKey": [
                        40,
                        "String!"
                    ],
                    "oldKey": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        32,
                        "PostFilePurpose!"
                    ]
                }
            ],
            "updateReportState": [
                57,
                {
                    "reportId": [
                        22,
                        "Int!"
                    ],
                    "state": [
                        37,
                        "ReportState!"
                    ]
                }
            ],
            "updateSellerReview": [
                58,
                {
                    "content": [
                        40
                    ],
                    "rating": [
                        22
                    ],
                    "reviewId": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40
                    ]
                }
            ],
            "updateStoreDescription": [
                59,
                {
                    "description": [
                        40,
                        "String!"
                    ],
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "updateStoreFile": [
                60,
                {
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "newKey": [
                        40,
                        "String!"
                    ],
                    "oldKey": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        39,
                        "StoreFilePurpose!"
                    ]
                }
            ],
            "updateStoreLocation": [
                59,
                {
                    "country": [
                        40,
                        "String!"
                    ],
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "updateStorePhoneNumber": [
                59,
                {
                    "phone": [
                        40,
                        "String!"
                    ],
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "updateStoreRating": [
                61,
                {
                    "content": [
                        40
                    ],
                    "rating": [
                        22
                    ],
                    "ratingId": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40
                    ]
                }
            ],
            "updateStoreTitle": [
                59,
                {
                    "storeId": [
                        40,
                        "String!"
                    ],
                    "title": [
                        40,
                        "String!"
                    ]
                }
            ],
            "updateUserEmail": [
                62,
                {
                    "email": [
                        40,
                        "String!"
                    ]
                }
            ],
            "updateUserFile": [
                63,
                {
                    "fileExt": [
                        40,
                        "String!"
                    ],
                    "newKey": [
                        40,
                        "String!"
                    ],
                    "oldKey": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        41,
                        "UserFilePurpose!"
                    ]
                }
            ],
            "updateUserName": [
                62,
                {
                    "name": [
                        40,
                        "String!"
                    ]
                }
            ],
            "__typename": [
                40
            ]
        },
        "PostFilePurpose": {},
        "PriceTag": {},
        "PricingType": {},
        "Query": {
            "gemAdvert": [
                45,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "gemAdvertFile": [
                48,
                {
                    "advertId": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        0,
                        "AdvertFilePurpose!"
                    ]
                }
            ],
            "gemPost": [
                49,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "gemPostFile": [
                50,
                {
                    "postId": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        32,
                        "PostFilePurpose!"
                    ]
                }
            ],
            "getAllGemOffersForSeller": [
                46,
                {
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "getAllJewelleryOffersForSeller": [
                52,
                {
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "getFollowers": [
                62
            ],
            "getFollowingStores": [
                59
            ],
            "getGemBidDetails": [
                46,
                {
                    "bidId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "getHomeFeedGemAdvertRecommendations": [
                45
            ],
            "getHomeFeedGemPostRecommendations": [
                49
            ],
            "getHomeFeedJewelleryAdvertRecommendations": [
                51
            ],
            "getHomeFeedJewelleryPostRecommendations": [
                55
            ],
            "getJewelleryBidDetails": [
                52,
                {
                    "bidId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "getStoreFile": [
                60,
                {
                    "purpose": [
                        39,
                        "StoreFilePurpose!"
                    ],
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "getUserGemAdvertRecommendations": [
                45
            ],
            "getUserGemPostRecommendations": [
                49
            ],
            "getUserJewelleryAdvertRecommendations": [
                51
            ],
            "getUserJewelleryPostRecommendations": [
                55
            ],
            "jewelleryAdvert": [
                51,
                {
                    "advertId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "jewelleryAdvertFile": [
                54,
                {
                    "advertId": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        0,
                        "AdvertFilePurpose!"
                    ]
                }
            ],
            "jewelleryPost": [
                55,
                {
                    "postId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "jewelleryPostFile": [
                56,
                {
                    "postId": [
                        40,
                        "String!"
                    ],
                    "purpose": [
                        32,
                        "PostFilePurpose!"
                    ]
                }
            ],
            "me": [
                62
            ],
            "ping": [
                40
            ],
            "searchGemAdverts": [
                45,
                {
                    "approvalState": [
                        3
                    ],
                    "bankTransfer": [
                        4
                    ],
                    "caratWeight": [
                        40
                    ],
                    "cardPayment": [
                        4
                    ],
                    "cashOnDelivery": [
                        4
                    ],
                    "certification": [
                        6
                    ],
                    "clarity": [
                        7
                    ],
                    "color": [
                        8
                    ],
                    "cut": [
                        11
                    ],
                    "maxPrice": [
                        5
                    ],
                    "minPrice": [
                        5
                    ],
                    "origin": [
                        40
                    ],
                    "published": [
                        4
                    ],
                    "quality": [
                        16
                    ],
                    "shape": [
                        17
                    ],
                    "treatment": [
                        40
                    ],
                    "type": [
                        20
                    ]
                }
            ],
            "searchJewelleryAdverts": [
                51,
                {
                    "approvalState": [
                        3
                    ],
                    "category": [
                        23
                    ],
                    "gemStoneClarity": [
                        7
                    ],
                    "gemStoneCut": [
                        11
                    ],
                    "gemStoneType": [
                        20
                    ],
                    "gemStoneWeight": [
                        40
                    ],
                    "material": [
                        28
                    ],
                    "maxPrice": [
                        5
                    ],
                    "minPrice": [
                        5
                    ],
                    "occasion": [
                        29
                    ],
                    "published": [
                        4
                    ],
                    "size": [
                        30
                    ]
                }
            ],
            "searchReports": [
                57,
                {
                    "id": [
                        22
                    ],
                    "itemId": [
                        40
                    ],
                    "state": [
                        37
                    ],
                    "userId": [
                        40
                    ]
                }
            ],
            "searchStores": [
                59,
                {
                    "title": [
                        40
                    ]
                }
            ],
            "sellerGemPosts": [
                49,
                {
                    "sellerId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "sellerJewelleryPosts": [
                55,
                {
                    "sellerId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "sellerReview": [
                58,
                {
                    "reviewId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "sellerReviews": [
                58,
                {
                    "rating": [
                        22
                    ],
                    "sellerId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "store": [
                59,
                {
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "storeGemAdverts": [
                45,
                {
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "storeJewelleryAdverts": [
                51,
                {
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "storeRatingDetails": [
                61,
                {
                    "ratingId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "storeRatings": [
                61,
                {
                    "rating": [
                        22
                    ],
                    "storeId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "user": [
                62,
                {
                    "userId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "userFile": [
                63,
                {
                    "purpose": [
                        41,
                        "UserFilePurpose!"
                    ],
                    "userId": [
                        40,
                        "String!"
                    ]
                }
            ],
            "users": [
                62
            ],
            "__typename": [
                40
            ]
        },
        "ReportEntityType": {},
        "ReportState": {},
        "SaleState": {},
        "StoreFilePurpose": {},
        "String": {},
        "UserFilePurpose": {},
        "UserRole": {},
        "feed_item": {
            "id": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "following_store": {
            "follower": [
                62
            ],
            "store": [
                59
            ],
            "__typename": [
                40
            ]
        },
        "gem_advert": {
            "advertisementType": [
                40
            ],
            "approvalState": [
                40
            ],
            "archived": [
                4
            ],
            "bankTransfer": [
                4
            ],
            "caratWeight": [
                40
            ],
            "cardPayment": [
                4
            ],
            "cashOnDelivery": [
                4
            ],
            "certification": [
                40
            ],
            "certificationImages": [
                48
            ],
            "clarity": [
                40
            ],
            "color": [
                40
            ],
            "colorIntensity": [
                40
            ],
            "colorOvertone": [
                40
            ],
            "cut": [
                40
            ],
            "description": [
                40
            ],
            "fluorescence": [
                40
            ],
            "form": [
                40
            ],
            "id": [
                21
            ],
            "location": [
                40
            ],
            "maxPrice": [
                5
            ],
            "minPrice": [
                5
            ],
            "offers": [
                46,
                {
                    "userId": [
                        40
                    ]
                }
            ],
            "origin": [
                40
            ],
            "polish": [
                40
            ],
            "pricingType": [
                40
            ],
            "published": [
                4
            ],
            "quality": [
                40
            ],
            "shape": [
                40
            ],
            "stock": [
                22
            ],
            "storeId": [
                21
            ],
            "subType": [
                40
            ],
            "symmetry": [
                40
            ],
            "thumbnails": [
                48
            ],
            "title": [
                40
            ],
            "treatment": [
                40
            ],
            "type": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "gem_advert_bid": {
            "counter": [
                5
            ],
            "counterMessage": [
                40
            ],
            "id": [
                21
            ],
            "offer": [
                5
            ],
            "offerMessage": [
                40
            ],
            "threadId": [
                21
            ],
            "timestamp": [
                22
            ],
            "__typename": [
                40
            ]
        },
        "gem_advert_bidding_thread": {
            "advert": [
                45
            ],
            "bidder": [
                62
            ],
            "id": [
                21
            ],
            "state": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "gem_advert_file": {
            "fileExt": [
                40
            ],
            "key": [
                21
            ],
            "ownerId": [
                21
            ],
            "purpose": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "gem_post": {
            "approvalState": [
                40
            ],
            "archived": [
                4
            ],
            "authorId": [
                21
            ],
            "content": [
                40
            ],
            "id": [
                40
            ],
            "images": [
                50
            ],
            "isLiked": [
                4
            ],
            "likes": [
                22
            ],
            "published": [
                4
            ],
            "title": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "gem_post_file": {
            "fileExt": [
                40
            ],
            "key": [
                40
            ],
            "ownerId": [
                21
            ],
            "postId": [
                21
            ],
            "purpose": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "jewellery_advert": {
            "advertisementType": [
                40
            ],
            "approvalState": [
                40
            ],
            "archived": [
                4
            ],
            "bankTransfer": [
                4
            ],
            "cardPayment": [
                4
            ],
            "cashOnDelivery": [
                4
            ],
            "category": [
                40
            ],
            "certificationImages": [
                54
            ],
            "description": [
                40
            ],
            "gemStoneClarity": [
                40
            ],
            "gemStoneCut": [
                40
            ],
            "gemStoneType": [
                40
            ],
            "gemStoneWeight": [
                40
            ],
            "id": [
                21
            ],
            "location": [
                40
            ],
            "material": [
                40
            ],
            "maxPrice": [
                5
            ],
            "minPrice": [
                5
            ],
            "occasion": [
                40
            ],
            "offers": [
                52,
                {
                    "userId": [
                        40
                    ]
                }
            ],
            "pricingType": [
                40
            ],
            "published": [
                4
            ],
            "size": [
                40
            ],
            "stock": [
                22
            ],
            "storeId": [
                21
            ],
            "thumbnails": [
                54
            ],
            "title": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "jewellery_advert_bid": {
            "counter": [
                5
            ],
            "counterMessage": [
                40
            ],
            "id": [
                21
            ],
            "offer": [
                5
            ],
            "offerMessage": [
                40
            ],
            "timestamp": [
                22
            ],
            "token": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "jewellery_advert_bidding_thread": {
            "advert": [
                51
            ],
            "bidder": [
                62
            ],
            "id": [
                21
            ],
            "state": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "jewellery_advert_file": {
            "advertId": [
                40
            ],
            "fileExt": [
                40
            ],
            "key": [
                21
            ],
            "ownerId": [
                40
            ],
            "purpose": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "jewellery_post": {
            "approvalState": [
                40
            ],
            "archived": [
                4
            ],
            "authorID": [
                21
            ],
            "content": [
                40
            ],
            "id": [
                40
            ],
            "images": [
                56
            ],
            "isLiked": [
                4
            ],
            "likes": [
                22
            ],
            "published": [
                4
            ],
            "title": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "jewellery_post_file": {
            "fileExt": [
                40
            ],
            "key": [
                40
            ],
            "ownerId": [
                21
            ],
            "postId": [
                21
            ],
            "purpose": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "report": {
            "entityType": [
                40
            ],
            "id": [
                21
            ],
            "itemId": [
                21
            ],
            "reason": [
                40
            ],
            "state": [
                40
            ],
            "timestamp": [
                22
            ],
            "user": [
                62
            ],
            "__typename": [
                40
            ]
        },
        "seller_review": {
            "author": [
                62
            ],
            "content": [
                40
            ],
            "id": [
                21
            ],
            "rating": [
                22
            ],
            "seller": [
                62
            ],
            "title": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "store": {
            "country": [
                40
            ],
            "description": [
                40
            ],
            "gemAdverts": [
                45,
                {
                    "page": [
                        22,
                        "Int!"
                    ],
                    "withOffers": [
                        4,
                        "Boolean!"
                    ]
                }
            ],
            "gemOffers": [
                46
            ],
            "id": [
                21
            ],
            "images": [
                60
            ],
            "isFollowing": [
                4
            ],
            "jewelleryAdverts": [
                51,
                {
                    "page": [
                        22,
                        "Int!"
                    ],
                    "withOffers": [
                        4,
                        "Boolean!"
                    ]
                }
            ],
            "jewelleryOffers": [
                52
            ],
            "ownerId": [
                21
            ],
            "phone": [
                40
            ],
            "title": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "store_file": {
            "fileExt": [
                40
            ],
            "key": [
                21
            ],
            "ownerId": [
                40
            ],
            "purpose": [
                40
            ],
            "storeId": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "store_rating": {
            "author": [
                62
            ],
            "content": [
                40
            ],
            "id": [
                21
            ],
            "rating": [
                22
            ],
            "store": [
                59
            ],
            "title": [
                40
            ],
            "__typename": [
                40
            ]
        },
        "user": {
            "email": [
                40
            ],
            "gemPosts": [
                49,
                {
                    "page": [
                        22
                    ]
                }
            ],
            "hasStore": [
                4
            ],
            "id": [
                21
            ],
            "jewelleryPosts": [
                55,
                {
                    "page": [
                        22
                    ]
                }
            ],
            "name": [
                40
            ],
            "profilePicture": [
                40
            ],
            "role": [
                40
            ],
            "sentGemOffers": [
                46,
                {
                    "advertId": [
                        40
                    ],
                    "bidState": [
                        38
                    ]
                }
            ],
            "store": [
                59
            ],
            "__typename": [
                40
            ]
        },
        "user_file": {
            "fileExt": [
                40
            ],
            "key": [
                21
            ],
            "purpose": [
                40
            ],
            "userId": [
                40
            ],
            "__typename": [
                40
            ]
        }
    }
}
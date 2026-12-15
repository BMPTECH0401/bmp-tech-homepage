export const commercialProducts = {
  product01: {
    type: "Full stack 플랫폼",
    num: "PRODUCT 01",
    title: "CMR DBR 복합 시스템 (가칭)",
    image: "/product01.png",
    overview: "제품 상세 정보는 고객지원으로 문의해 주세요.",
  },
  product02: {
    type: "Full stack 플랫폼",
    num: "PRODUCT 02",
    title: "Hyperknife2",
    image: "/product02.png",
    overview: "제품 상세 정보는 고객지원으로 문의해 주세요.",
  },
};

export const pcbBoards = {
  board01: {
    type: "Embedded Boards & Platforms",
    num: "BOARD 01",
    title: "Cooling Mono RF Platform",
    sub: "6.78 MHz High-Power RF Output, Real-Time Sensing & Protection",
    tagline: "의료·뷰티 RF 시스템을 위한 고정밀 제어 및 파워 플랫폼",
    image: "/board01.png",
    cardDescription: "6.78 MHz RF 출력 제어와 실시간 계측·보호 기능을 통합한 고정밀 RF 플랫폼입니다.",
    features: [
      "6.78 MHz 정밀 RF 주파수 생성 및 최대 200 Watt 출력",
      "16-bit DAC 기반 RF 출력 레벨 제어",
      "RF 전류·전압·위상·REQM 실시간 계측",
      "다중 안전 모니터링 및 외부 장치 연동"
    ],
    // 실제 파일을 public 폴더에 넣고 src에 "/파일명.mp4" 또는 "/파일명.jpg"를 입력합니다.
    // kind: "video" (동영상), "image" (사진). src가 비어 있으면 첨부 공간이 표시됩니다.
    media: [
      {
        kind: "video",
        src: "",
        title: "200 Watt RF 출력 측정",
        description: "200 Watt RF 출력 및 측정 파형을 확인하는 사진 또는 동영상",
      },
      {
        kind: "video",
        src: "",
        title: "RF 출력 시 센싱 파라미터 표시",
        description: "RF 전류·전압·위상 등 센싱 파라미터 표시를 확인하는 사진 또는 동영상",
      }
    ],

    overview:
      "32-bit ARM Cortex-M4 MCU와 FPGA의 듀얼 프로세싱 아키텍처를 기반으로, 정밀 RF 출력 제어·실시간 계측·다중 안전 모니터링 기능을 하나의 6-Layer PCB에 통합한 RF 제어 플랫폼입니다.",

    generalInfo: [
      ["PCB Structure", "6-Layer PCB"],
      ["Main Input", "48 VDC"],
      ["RF Frequency", "6.78 MHz"],
      ["Maximum Output", "200 Watt"],
      ["Control Structure", "ARM Cortex-M4 MCU + FPGA"],
      ["Output Control", "16-bit Precision DAC"],
      ["Main Application", "Medical & Beauty RF System"]
    ],

    environment: [
      ["Operating Temperature", "적용 제품 요구사항에 따라 협의"],
      ["Storage Temperature", "적용 제품 요구사항에 따라 협의"],
      ["Operating Humidity", "적용 제품 요구사항에 따라 협의"],
      ["Storage Humidity", "적용 제품 요구사항에 따라 협의"]
    ],

    applications: [
      "Medical RF System",
      "Beauty RF System",
      "Cooling Mono RF Device",
      "Custom OEM RF Platform"
    ],

   specGroups: [
  {
    title: "RF Output",
    rows: [
      ["Operating Frequency", "6.78 MHz"],
      ["Output Waveform", "Sine Wave"],
      ["Maximum Output Power", "200 Watt"],
      ["Load Impedance Range", "75–400 Ω"],
      ["Nominal Load", "250 Ω"]
    ]
  },
  {
    title: "Measurement & Control",
    rows: [
      ["Measurement Signals", "RF Current / Voltage / Phase / REQM"]
    ]
  },
  {
    title: "Communication",
    rows: [
      ["LCD Communication", "LCD Protocol Support"],
      ["External Interface", "Handpiece / Foot Switch / External Device"]
    ]
  },
  {
    title: "Monitoring & Protection",
    rows: [
      ["Board Temperature Monitoring", "Real-Time Board Temperature Monitoring"],
      ["Foot Switch Input", "1 Channel"],
      ["Discharge Circuit", "Supported"],
      ["Watchdog", "Supported"],
      ["Thermal Shutdown", "60 °C"],
      ["Monitoring Structure", "다중 안전 모니터링"]
    ]
  },
  {
    title: "Customization & Technical Support",
    rows: [
      ["Circuit Customization", "고객 요구사항에 따른 회로 설계 변경 지원"],
      ["Firmware Customization", "운용 조건에 따른 제어 펌웨어 개발 지원"],
      ["LCD Interface", "LCD 통신 및 사용자 인터페이스 연동 지원"],
      ["External Interface", "핸드피스 및 외부 장치 인터페이스 변경 지원"],
      ["Test & Inspection", "제품 시험 및 검사 과정의 기술 대응 지원"],
      ["Technical Documents", "시험 및 인증 준비에 필요한 기술 자료 전달 가능"],
      ["Medical Device Standards", "의료기기 관련 규격 요구사항을 고려한 설계 및 개발 지원"]
    ]
  }
]
  },

  board02: {
    type: "Embedded Boards & Platforms",
    num: "BOARD 02",
    title: "Dynamic Bipolar RF Platform",
    sub: "4-Channel Independent Bipolar RF Output & 1 / 2 MHz Frequency Selection",
    tagline: "4채널 독립 출력을 지원하는 피부의료용 Bipolar RF 플랫폼",
    image: "/board02.png",
    cardDescription: "4개의 독립 RF 출력 채널을 기반으로 채널당 최대 50 W의 Bipolar RF 출력을 지원하며, 각 채널에서 1 MHz와 2 MHz 주파수를 선택할 수 있도록 설계된 멀티채널 RF 플랫폼입니다.",
    features: [
      "4채널 독립 Bipolar RF 출력",
      "채널당 최대 50 W 출력",
      "채널별 1 MHz / 2 MHz 선택",
      "실시간 전류 모니터링"
    ],
    // 실제 파일을 public 폴더에 넣고 src에 "/파일명.mp4" 또는 "/파일명.jpg"를 입력합니다.
    // kind: "video" (동영상), "image" (사진). src가 비어 있으면 첨부 공간이 표시됩니다.
    media: [
      {
        kind: "video",
        src: "",
        title: "다채널 RF 출력 측정",
        description: "4채널 독립 Bipolar RF 출력 및 측정 파형을 확인하는 사진 또는 동영상",
      }
    ],

    overview:
      "4개의 독립 RF 출력 채널을 기반으로 각 채널당 최대 50 W의 Bipolar RF 출력을 지원하며, 채널별로 1 MHz와 2 MHz 주파수를 선택할 수 있도록 설계된 멀티채널 RF 플랫폼입니다.",

    generalInfo: [
      ["Board Type", "Quad-Channel Bipolar RF Generator"],
      ["Main Input", "48 VDC"],
      ["RF Frequency", "1 MHz / 2 MHz"],
      ["Output Channels", "4 Channels"],
      ["Output per Channel", "50 Watt"],
      ["Total Output", "Maximum 200 Watt"],
      ["Nominal Load", "250 Ω"],
      ["Control Structure", "STM32F405VG MCU + Cyclone 10 LP FPGA"],
      ["Main Application", "Medical & Beauty Bipolar RF System"]
    ],

    environment: [
      ["Operating Temperature", "적용 제품 요구사항에 따라 협의"],
      ["Storage Temperature", "적용 제품 요구사항에 따라 협의"],
      ["Operating Humidity", "적용 제품 요구사항에 따라 협의"],
      ["Storage Humidity", "적용 제품 요구사항에 따라 협의"]
    ],

    applications: [
      "Dynamic Bipolar RF Device",
      "Multipolar RF System",
      "Medical RF Skin Care System",
      "Custom OEM RF Platform"
    ],

    specGroups: [
      {
        title: "RF Output",
        rows: [
          ["Output Type", "Bipolar RF"],
          ["Operating Frequency", "1 MHz / 2 MHz"],
          ["Output Channels", "4 Independent Channels"],
          ["Output Power", "50 Watt per Channel"],
          ["Total Output Power", "Maximum 200 Watt"],
          ["Nominal Load", "250 Ω"],
          ["Frequency Selection", "Channel-by-Channel Selection"],
          ["Handpiece Support", "Bipolar Handpiece 4 Types"]
        ]
      },
      {
        title: "Processor",
        rows: [
          ["Main Processor", "STM32F405VG"],
          ["Processor Core", "32-bit ARM Cortex-M4"],
          ["Logic Processor", "Cyclone 10 LP FPGA"],
          ["FPGA Device", "10CL006YE144"],
          ["Processing Structure", "MCU + FPGA Dual Processing"]
        ]
      },
      {
        title: "Measurement & Control",
        rows: [
          ["Current Measurement", "4-Channel Output Current Monitoring"],
          ["Current Detection", "4-Channel Detection Current Monitoring"],
          ["Measurement ADC", "MCP3464RT 16-bit Multi-Channel ADC"],
          ["Signal Amplifier", "AD8226 Instrumentation Amplifier"],
          ["Power Adjustment", "AD5272 Digital Potentiometer"],
          ["Output Control", "Independent Channel Control"],
          ["PLL Lock Monitoring", "Supported"]
        ]
      },
      {
        title: "Communication",
        rows: [
          ["Serial Communication", "RS232 / UART"],
          ["MCU UART", "USART2 / USART3 / USART6"],
          ["MCU-FPGA Communication", "UART"],
          ["Measurement Interface", "SPI"],
          ["External Interface", "Foot Switch / Handpiece / External Device"],
          ["Foot Switch Input", "2 Channels"]
        ]
      },
      {
        title: "Power Sources",
        rows: [
          ["Main Input", "48 VDC"],
          ["Internal Power", "5 VDC / 3.3 VDC / ±12 VDC"],
          ["Variable DC Output", "4 Independent DC Power Outputs"],
          ["DC-DC Controller", "LM70880-Q1"],
          ["Output Adjustment", "AD5272 Digital Potentiometer"],
          ["RF Gate Supply", "12 VDC"],
          ["Power Monitoring", "Current and DC Output Monitoring"]
        ]
      },
      {
        title: "RF Power Stage",
        rows: [
          ["RF Channels", "4 Independent Channels"],
          ["Gate Driver", "IX4310TTR"],
          ["Power MOSFET", "IPB600N25N3G"],
          ["Channel Structure", "Push-Pull Bipolar RF Amplifier"],
          ["Output Transformer", "Custom RF Transformer"],
          ["Matching Network", "Channel-Specific LC Matching Circuit"],
          ["Heat Dissipation", "FET 및 전원부 방열판 적용 구조"]
        ]
      },
      {
        title: "Monitoring & Protection",
        rows: [
          ["Current Monitoring", "4-Channel Real-Time Monitoring"],
          ["PLL Lock Detection", "Supported"],
          ["Watchdog", "Supported"],
          ["System Reset", "Automatic Reset Support"],
          ["Foot Switch Monitoring", "2 Channels"],
          ["DC Power Enable", "Independent Control"],
          ["Thermal Design", "RF FET 및 DC-DC 전원부 방열 구조 적용"],
          ["Monitoring Structure", "다중 안전 모니터링"]
        ]
      },
      {
        title: "Customization & Technical Support",
        rows: [
          ["Circuit Customization", "고객 요구사항에 따른 회로 설계 변경 지원"],
          ["Firmware Customization", "채널 제어 및 동작 조건에 따른 펌웨어 개발 지원"],
          ["Frequency Customization", "RF 주파수 및 채널 운용 조건 변경 지원"],
          ["Handpiece Interface", "Bipolar 핸드피스 인터페이스 변경 지원"],
          ["LCD Interface", "LCD 통신 및 사용자 인터페이스 연동 지원"],
          ["Test & Inspection", "제품 시험 및 검사 과정의 기술 대응 지원"],
          ["Technical Documents", "시험 및 인증 준비에 필요한 기술 자료 전달 가능"],
          ["Medical Device Standards", "의료기기 관련 규격 요구사항을 고려한 설계 및 개발 지원"]
        ]
      }
    ]
  },

  board03: {
    type: "Embedded Boards & Platforms",
    num: "BOARD 03",
    title: "Multi-Frequency Mono/Bipolar RF Platform",
    sub: "1 / 1.5 / 2 MHz Multi-Frequency Mono & Bipolar RF Control",
    tagline:
      "1 MHz, 1.5 MHz, 2 MHz를 지원하는 Mono / Bipolar RF 통합 제어 보드",
    image: "/board03.png",
    cardDescription: "1 MHz, 1.5 MHz, 2 MHz 주파수를 지원하며 Monopolar 및 Bipolar 핸드피스를 모두 연결할 수 있도록 설계된 RF 플랫폼입니다.",
    features: [
      "1 MHz / 1.5 MHz / 2 MHz 지원",
      "Monopolar 및 Bipolar 출력",
      "RF 출력 전류 모니터링",
      "RS232 / UART 통신"
    ],
    // 실제 파일을 public 폴더에 넣고 src에 "/파일명.mp4" 또는 "/파일명.jpg"를 입력합니다.
    // kind: "video" (동영상), "image" (사진). src가 비어 있으면 첨부 공간이 표시됩니다.
    media: [
      {
        kind: "video",
        src: "",
        title: "Mono / Bipolar RF 동작",
        description: "Mono 및 Bipolar RF 출력 동작을 확인하는 사진 또는 동영상",
      }
    ],

    overview:
      "STM32F405 기반 메인 제어 구조와 다중 주파수 RF 생성 회로를 기반으로, Monopolar 및 Bipolar 핸드피스를 모두 지원하도록 설계된 RF 플랫폼입니다. 1 MHz, 1.5 MHz, 2 MHz 주파수 선택, RF 출력 제어, 전류 모니터링, 통신 및 전원 관리를 하나의 플랫폼에 통합했습니다.",

    generalInfo: [
      ["Board Type", "Mono / Bipolar RF Generator Board"],
      ["Input Voltage", "35–55 VDC"],
      ["RF Frequency", "1 MHz / 1.5 MHz / 2 MHz"],
      ["RF Mode", "Monopolar / Bipolar"],
      ["Handpiece Support", "Mono 1종 / Bipolar 3종"],
      ["Main Processor", "STM32F405VGT6"],
      ["Output Control", "Digital Potentiometer Control"],
      ["Communication", "RS232 / UART"],
      ["Main Application", "Medical & Beauty RF System"]
    ],

    environment: [
      ["Operating Temperature", "적용 제품 요구사항에 따라 협의"],
      ["Storage Temperature", "적용 제품 요구사항에 따라 협의"],
      ["Operating Humidity", "적용 제품 요구사항에 따라 협의"],
      ["Storage Humidity", "적용 제품 요구사항에 따라 협의"]
    ],

    applications: [
      "Mono RF Beauty System",
      "Bipolar RF Beauty System",
      "Multi-Frequency RF Device",
      "Custom OEM RF Platform"
    ],

    specGroups: [
      {
        title: "RF Output",
        rows: [
          ["Output Type", "Monopolar / Bipolar RF"],
          ["Operating Frequency", "1 MHz / 1.5 MHz / 2 MHz"],
          ["Frequency Selection", "Selectable by Control Logic"],
          ["Monopolar Output", "Supported"],
          ["Bipolar Output", "3 Handpiece Channels"],
          ["Output Structure", "Single RF Amplifier Platform"],
          ["RF Output Monitoring", "Supported"]
        ]
      },
      {
        title: "Processor",
        rows: [
          ["Main Processor", "STM32F405VGT6"],
          ["Processor Core", "32-bit ARM Cortex-M4"],
          ["Clock", "8 MHz Main Oscillator"],
          ["Memory", "External EEPROM Support"],
          ["Watchdog", "Supported"],
          ["Debug Interface", "JTAG / SWD"]
        ]
      },
      {
        title: "Frequency Control",
        rows: [
          ["Frequency Modes", "1 MHz / 1.5 MHz / 2 MHz"],
          ["Frequency Selection Logic", "Digital Logic Control"],
          ["Frequency Enable", "Supported"],
          ["High / Low Frequency Output", "Supported"],
          ["RF Timing Control", "Digital Logic Circuit"],
          ["Frequency Feedback", "Monitoring Support"]
        ]
      },
      {
        title: "Measurement & Control",
        rows: [
          ["Current Measurement", "RF Output Current Monitoring"],
          ["Current Sensor", "Instrumentation Amplifier Based"],
          ["Output Adjustment", "AD5272 Digital Potentiometer"],
          ["Power Good Monitoring", "Supported"],
          ["Current Monitor Output", "Supported"],
          ["Relay Control", "3 Channels"],
          ["Handpiece Selection", "Mono / Bipolar Selection"]
        ]
      },
      {
        title: "Communication",
        rows: [
          ["Serial Communication", "RS232 / UART"],
          ["UART Channels", "USART2 / USART3"],
          ["External Communication", "MAX3232 RS232 Transceiver"],
          ["USB Debug", "FT231XS USB-UART"],
          ["External Interface", "LCD / External Controller"],
          ["Firmware Development", "Custom Firmware Available"]
        ]
      },
      {
        title: "Power Sources",
        rows: [
          ["Main Input", "35–55 VDC"],
          ["Primary DC Output", "Variable DC Output"],
          ["Internal Power", "15 VDC / -15 VDC / 5 VDC / 3.3 VDC"],
          ["DC-DC Controller", "LT8390"],
          ["Output Adjustment", "AD5272 Digital Potentiometer"],
          ["Isolated Power", "Isolated 5 VDC Supply"],
          ["Fan Output", "4 Channels"]
        ]
      },
      {
        title: "RF Power Stage",
        rows: [
          ["RF Amplifier", "Single RF Amplifier"],
          ["Gate Driver", "UCC27614"],
          ["Power Transistor", "High-Speed RF Power Transistor"],
          ["Output Transformer", "Custom RF Transformer"],
          ["Matching Network", "Frequency-Selectable LC Network"],
          ["Handpiece Output", "Mono 1 / Bipolar 3"],
          ["Heat Dissipation", "FET Bottom-Side Heatsink Structure"]
        ]
      },
      {
        title: "Monitoring & Protection",
        rows: [
          ["Output Current Monitoring", "Supported"],
          ["DC-DC Power Good", "Supported"],
          ["DC-DC Current Monitor", "Supported"],
          ["Watchdog Monitoring", "Supported"],
          ["Relay Status Control", "3 Channels"],
          ["Fan Control", "4 Channels"],
          ["Isolation", "Digital Isolator Applied"],
          ["Monitoring Structure", "다중 안전 모니터링"]
        ]
      },
      {
        title: "Customization & Technical Support",
        rows: [
          [
            "Circuit Customization",
            "고객 요구사항에 따른 회로 설계 변경 지원"
          ],
          [
            "Firmware Customization",
            "주파수 선택 및 핸드피스 제어 펌웨어 개발 지원"
          ],
          [
            "Frequency Customization",
            "1 MHz / 1.5 MHz / 2 MHz 운용 조건 변경 지원"
          ],
          [
            "Handpiece Interface",
            "Mono 및 Bipolar 핸드피스 인터페이스 변경 지원"
          ],
          [
            "LCD Interface",
            "LCD 통신 및 사용자 인터페이스 연동 지원"
          ],
          [
            "Test & Inspection",
            "제품 시험 및 검사 과정의 기술 대응 지원"
          ],
          [
            "Technical Documents",
            "시험 및 인증 준비에 필요한 기술 자료 전달 가능"
          ],
          [
            "Medical Device Standards",
            "의료기기 관련 규격 요구사항을 고려한 설계 및 개발 지원"
          ]
        ]
      }
    ]
  },

  board04: {
    type: "Embedded Boards & Platforms",
    num: "BOARD 04",
    title: "nRF5340 BLE & Multi-Sensor Platform",
    sub: "Compact BLE Communication, 4-Wavelength Hemoglobin Sensing, Temperature & Motion Detection",
    image: "/board04.png",
    cardDescription: "nRF5340 기반 소형 폼팩터에 BLE 통신과 4파장 헤모글로빈 측정, 온도·움직임 감지를 통합한 B2B 회로 설계·펌웨어 개발 사례입니다.",
    media: [
      {
        kind: "video",
        src: "/board04ble.mp4",
        title: "BLE 무선 통신 동작 시연",
        description: "nRF5340 기반 BLE 연결 및 무선 데이터 송수신 동작 시연",
      },
      {
        kind: "video",
        src: "/board04measurement.mp4",
        title: "4파장 센싱 및 LCD 표시 동작 시연",
        description: "광학 센싱 반응과 측정 상태·결과가 제품 LCD에 표시되는 동작 시연",
      },
    ],
    overview:
      "소형 디바이스 환경에서 무선 통신과 다중 생체·환경 센싱을 안정적으로 동작시키기 위해 설계한 nRF5340 기반 임베디드 플랫폼입니다. 한정된 공간 내 고밀도 회로·PCB 설계부터 센서 제어, 실시간 신호 처리, BLE 무선 연동 및 LCD 상태 표시 펌웨어까지 B2B 맞춤형 개발 역량을 보여주기 위한 레퍼런스입니다.",
    features: [
      "소형 통합 하드웨어 및 전력·노이즈 설계: BLE 무선부와 광학 센싱, 온도·움직임 감지 기능을 집적하고 전원 안정성과 노이즈 특성을 고려한 회로·PCB 설계",
      "다중 센서 동시 취득 및 상태 판별: 4파장 광학 신호, 온도 및 움직임 감지 데이터를 활용한 측정 상태 및 신호 안정성 대응 구조 구현",
      "BLE 무선 통신 및 실시간 제어 펌웨어: nRF5340 기반 BLE 연결·데이터 송수신과 센서 취득·LCD 표시 제어",
      "회로 설계부터 펌웨어·동작 검증까지 원스톱 외주 지원: 고객 요구 사양에 맞춘 하드웨어 설계, 펌웨어 개발, 시제품 검증 및 양산 연계 기술 지원"
    ],
    specs: [
      ["메인 프로세서 / 무선", "nRF5340 기반 BLE 통신 및 시스템 제어", "nRF5340 외 IC 파트넘버는 비공개"],
      ["센싱 구성", "4파장 광학 측정 + 온도 감지 + 움직임 감지", "신호 품질 및 상태 판별 펌웨어 연동"],
      ["디스플레이 / 출력", "임베디드 LCD 상태·측정 결과 표시 및 BLE 송신", "현장 시연·검증용 UI 구성 가능"],
      ["외주 제공 범위", "회로 설계 · PCB · 펌웨어 · 시제품 동작 검증", "B2B 맞춤형 개발 문의 대응"]
    ],
    applications: [
      "소형 무선 센싱 디바이스",
      "다중 센서 통합 임베디드 시스템",
      "B2B 맞춤형 회로·펌웨어 개발"
    ]
  }
};

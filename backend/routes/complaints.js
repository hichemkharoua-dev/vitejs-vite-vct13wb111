const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Complaint = require('../models/Complaint');

// رفع انشغال جديد
router.post('/', auth, async (req, res) => {
  try {
    const {
      type,
      title,
      description,
      priority,
      location,
      address,
      state,
      municipality
    } = req.body;

    // إنشاء رقم انشغال فريد
    const complaintId = `COMP-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    const complaint = new Complaint({
      complaintId,
      user_id: req.user.id,
      type,
      title,
      description,
      priority,
      location,
      address,
      state,
      municipality,
      status: 'pending'
    });

    await complaint.save();

    res.status(201).json({
      success: true,
      complaintId: complaint.complaintId,
      message: 'تم رفع الانشغال بنجاح'
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      error: 'حدث خطأ أثناء رفع الانشغال'
    });
  }
});

// الحصول على انشغالات المستخدم
router.get('/my-complaints', auth, async (req, res) => {
  try {
    const complaints = await Complaint.find({ user_id: req.user.id })
      .sort({ created_at: -1 });

    res.json({
      success: true,
      complaints
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'حدث خطأ أثناء جلب الانشغالات'
    });
  }
});

// الحصول على انشغال محدد
router.get('/:id', auth, async (req, res) => {
  try {
    const complaint = await Complaint.findOne({ 
      complaintId: req.params.id 
    });

    if (!complaint) {
      return res.status(404).json({
        success: false,
        error: 'الانشغال غير موجود'
      });
    }

    res.json({
      success: true,
      complaint
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'حدث خطأ أثناء جلب الانشغال'
    });
  }
});

module.exports = router;